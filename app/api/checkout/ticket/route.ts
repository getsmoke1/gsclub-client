import { NextRequest, NextResponse } from "next/server";
import { issueTicket, clientIp } from "@/lib/checkout-shield";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const t = issueTicket(clientIp(req));
  return NextResponse.json(t, { headers: { "Cache-Control": "no-store" } });
}
