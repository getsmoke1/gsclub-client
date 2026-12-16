import crypto from "crypto";
import { prisma } from "@/lib/prisma";

/**
 * Checkout shield: protects the payment gateway from card-testing bots.
 *
 * Why: when bots push many declined cards through /api/checkout, the gateway (NMI)
 * suspends our account and real customers cannot pay. So the goal is to stop
 * suspicious attempts BEFORE they reach the gateway, and to keep the number of
 * declines per window below the gateway's tolerance.
 *
 * Everything here is first-party (no Cloudflare / third-party captcha):
 *  1. Signed, single-use, time-bound checkout ticket with a small proof-of-work.
 *  2. Persistent (database) velocity counters per IP, email and ZIP.
 *  3. Bot-pattern heuristics (throwaway email shape, honeypot).
 *  4. Global decline circuit breaker: when declines spike, only returning
 *     customers (or tickets that passed all checks) are allowed through.
 *
 * Counters live in the existing `Counter` collection (atomic upsert/increment),
 * so no schema change or migration is required.
 */

const SECRET = () =>
  process.env.CHECKOUT_SHIELD_SECRET || process.env.NEXTAUTH_SECRET || "";

const TICKET_MIN_AGE_MS = 6_000;          // a human needs time to fill in a card
const TICKET_MAX_AGE_MS = 45 * 60_000;
const POW_ZERO_HEX = 4;                    // ~65k hashes, ~1s in a browser

export const LIMITS = {
  ipAttempts10m: 4,        // any checkout attempt per IP per 10 min
  ipDeclines1h: 2,         // declined payments per IP per hour
  emailAttempts10m: 3,     // per email per 10 min
  zipDeclines1h: 4,        // declined payments for one shipping ZIP per hour
  globalDeclines10m: 6,    // circuit breaker: declines in 10 min across the site
};

const bucket = (ms: number) => Math.floor(Date.now() / ms);
const h = (s: string) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 24);

async function incr(name: string): Promise<number> {
  const row = await prisma.counter.upsert({
    where: { name },
    update: { value: { increment: 1 } },
    create: { name, value: 1 },
  });
  return row.value;
}

async function read(name: string): Promise<number> {
  const row = await prisma.counter.findUnique({ where: { name } });
  return row?.value ?? 0;
}

export function clientIp(req: Request): string {
  const h = req.headers;
  return (
    h.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

// ───────────────────────────── ticket + proof of work ─────────────────────────

function sign(payload: string): string {
  return crypto.createHmac("sha256", SECRET()).update(payload).digest("hex");
}

/** Issue a ticket bound to the caller's IP. Client must solve the PoW. */
export function issueTicket(ip: string) {
  const ts = Date.now();
  const rnd = crypto.randomBytes(12).toString("hex");
  const body = `${ts}.${rnd}.${h(ip)}`;
  return { ticket: `${body}.${sign(body)}`, zeros: POW_ZERO_HEX };
}

export type ShieldInput = { ticket?: string; nonce?: string; hp?: string };

/** Validates signature, age, ip binding, proof of work. Does NOT consume. */
function validateTicket(ip: string, s: ShieldInput): string | null {
  if (!SECRET()) return null; // not configured: skip (fail-open for ticket only)
  if (!s.ticket || !s.nonce) return "missing_ticket";
  const parts = s.ticket.split(".");
  if (parts.length !== 4) return "bad_ticket";
  const [ts, rnd, ipHash, sig] = parts;
  const body = `${ts}.${rnd}.${ipHash}`;
  const expected = sign(body);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return "bad_sig";
  const age = Date.now() - Number(ts);
  if (!(age >= TICKET_MIN_AGE_MS)) return "too_fast";
  if (age > TICKET_MAX_AGE_MS) return "expired";
  if (ipHash !== h(ip)) return "ip_mismatch";
  const digest = crypto.createHash("sha256").update(s.ticket + s.nonce).digest("hex");
  if (!digest.startsWith("0".repeat(POW_ZERO_HEX))) return "bad_pow";
  return null;
}

// ───────────────────────────── heuristics ─────────────────────────────────────

// Card-testing bots in the current wave use "firstname.12345@gmail.com"
const BOT_EMAIL = /^[a-z]{3,}\.\d{4,6}@(gmail|yahoo|outlook|hotmail)\.com$/i;

export function looksLikeBot(email: string, s: ShieldInput): string | null {
  if (s.hp) return "honeypot";
  if (BOT_EMAIL.test(email || "")) return "bot_email";
  return null;
}

async function isReturningCustomer(email: string): Promise<boolean> {
  if (!email) return false;
  const e = email.toLowerCase();
  try {
    const paid = await prisma.order.count({ where: { userEmail: e, isPaid: true } });
    if (paid > 0) return true;
  } catch { /* ignore */ }
  try {
    // Some legacy rows have createdAt = null, which makes findFirst throw; use raw-safe select
    const hist = await prisma.historicalCustomer.findFirst({ where: { email: e }, select: { id: true } });
    return !!hist;
  } catch {
    return false;
  }
}

// ───────────────────────────── main gate ─────────────────────────────────────

export type GateResult =
  | { ok: true; strict: boolean }
  | { ok: false; status: number; message: string; reason: string };

/**
 * Run BEFORE creating the order and BEFORE calling the gateway.
 */
async function gateInner(opts: {
  req: Request;
  email: string;
  zip: string;
  shield: ShieldInput;
}): Promise<GateResult> {
  const { req, email, zip, shield } = opts;
  const ip = clientIp(req);
  const em = (email || "").toLowerCase();

  const deny = (status: number, reason: string, message: string): GateResult => {
    console.warn(`[SHIELD] blocked reason=${reason} ip=${h(ip)} email=${h(em)}`);
    return { ok: false, status, message, reason };
  };

  // 1. returning customers are trusted (but still counted below)
  const returning = await isReturningCustomer(em);

  // 2. ticket (skip for returning customers so a slow script never blocks a real buyer)
  const tErr = validateTicket(ip, shield);
  if (tErr && !returning) {
    return deny(400, `ticket_${tErr}`, "Please refresh the page and try again.");
  }

  // 3. single use: one ticket = one attempt
  if (shield.ticket) {
    const uses = await incr(`sh:t:${h(shield.ticket)}`);
    if (uses > 1 && !returning) return deny(400, "ticket_reused", "Please refresh the page and try again.");
  }

  // 4. heuristics
  const bot = looksLikeBot(em, shield);
  if (bot && !returning) return deny(403, bot, "We could not process this order online. Please contact support.");

  // 5. velocity (persistent counters)
  const ipN = await incr(`sh:ip10:${h(ip)}:${bucket(600_000)}`);
  if (ipN > LIMITS.ipAttempts10m) return deny(429, "ip_velocity", "Too many checkout attempts. Please try again in a few minutes.");
  const emN = await incr(`sh:em10:${h(em)}:${bucket(600_000)}`);
  if (emN > LIMITS.emailAttempts10m) return deny(429, "email_velocity", "Too many checkout attempts. Please try again in a few minutes.");
  if ((await read(`sh:ipdecl1h:${h(ip)}:${bucket(3_600_000)}`)) >= LIMITS.ipDeclines1h)
    return deny(429, "ip_declines", "Too many declined payments. Please try again later or contact support.");
  if (zip && (await read(`sh:zipdecl1h:${h(zip)}:${bucket(3_600_000)}`)) >= LIMITS.zipDeclines1h && !returning)
    return deny(429, "zip_declines", "We could not process this order online. Please contact support.");

  // 6. circuit breaker: when declines spike, keep the gateway clean
  const strict = (await read(`sh:gdecl10:${bucket(600_000)}`)) >= LIMITS.globalDeclines10m;
  if (strict && !returning) {
    return deny(503, "strict_mode", "Payments are temporarily limited for new customers while we verify traffic. Please try again in 10 minutes or contact support.");
  }

  return { ok: true, strict };
}

/** Call after the gateway declined a payment. */
export async function recordDecline(req: Request, zip: string) {
  const ip = clientIp(req);
  await Promise.all([
    incr(`sh:ipdecl1h:${h(ip)}:${bucket(3_600_000)}`),
    zip ? incr(`sh:zipdecl1h:${h(zip)}:${bucket(3_600_000)}`) : Promise.resolve(0),
    incr(`sh:gdecl10:${bucket(600_000)}`),
  ]);
}

/** Fail-open wrapper: an internal shield error must never block a real customer. */
export async function gate(opts: Parameters<typeof gateInner>[0]): Promise<GateResult> {
  try {
    return await gateInner(opts);
  } catch (err) {
    console.error("[SHIELD] internal error, failing open:", err);
    return { ok: true, strict: false };
  }
}
