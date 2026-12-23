"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import useCart from "@/hooks/useCart";
import type { JuiceLine } from "@/lib/juice-lines";

export interface JuiceVariant {
  id: string;
  flavor: string;
  mg: string;
  stockStatus: "INSTOCK" | "OUTOFSTOCK" | "PREORDER";
  image: string | null;
}

export default function JuiceLinePage({ line, variants }: { line: JuiceLine; variants: JuiceVariant[] }) {
  const { addItem, loading: cartLoading } = useCart();
  const { data: session } = useSession();
  const email = session?.user?.email ?? null;

  const flavors = useMemo(() => line.flavors.filter((f) => variants.some((v) => v.flavor === f)), [line, variants]);
  const strengths = useMemo(() => line.strengths.filter((s) => variants.some((v) => v.mg === s.mg)), [line, variants]);

  const [mg, setMg] = useState(strengths.find((s) => s.mg === line.defaultStrength)?.mg ?? strengths[0]?.mg ?? "");
  const [flavor, setFlavor] = useState(flavors[0] ?? "");
  const [qty, setQty] = useState(1);

  const selected = variants.find((v) => v.flavor === flavor && v.mg === mg) ?? null;
  const preorder = selected?.stockStatus === "PREORDER";
  const oos = selected?.stockStatus === "OUTOFSTOCK";
  const img = selected?.image ?? variants[0]?.image ?? null;

  const handleAdd = async () => {
    if (!selected || oos) return;
    await addItem(email, { id: selected.id, quantity: qty, price: line.price });
  };

  return (
    <main className="font-unbounded pb-16 w-11/12 mx-auto">
      <nav className="pt-6 pb-4 text-xs text-gray-500 flex items-center gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/vape-juice" className="hover:underline">Vape Juice</Link>
        <span>/</span>
        <span className="text-gray-800">{line.shortName}</span>
      </nav>

      <div className="md:flex md:gap-10 md:items-start">
        <div className="md:w-1/2 md:sticky md:top-6">
          <div className="relative w-full rounded-3xl overflow-hidden bg-white border border-gray-100" style={{ paddingTop: "100%" }}>
            {img && (
              <Image src={img} alt={`${line.name} - ${flavor} ${mg}`} fill className="object-contain p-6" priority sizes="(min-width: 768px) 50vw, 100vw" />
            )}
          </div>
        </div>

        <div className="mt-6 md:mt-0 md:w-1/2">
          <p className="text-xs font-bold uppercase text-gray-500">{line.brand}</p>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">{line.name}</h1>
          <p className="text-2xl font-bold mt-3">${line.price.toFixed(2)}</p>
          <p className="text-sm mt-1 text-gray-600">
            {line.size} bottle - {line.vgpg} VG/PG - {line.kind === "salt" ? "Nicotine salt" : "Freebase"}
          </p>
          <p className={`text-sm font-semibold mt-2 ${preorder ? "text-purple-600" : oos ? "text-red-600" : "text-green-600"}`}>
            {preorder ? "Pre-Order" : oos ? "Out of Stock" : "In Stock"}
          </p>

          <div className="mt-6">
            <p className="font-bold text-sm mb-2">Nicotine strength: {strengths.find((s) => s.mg === mg)?.label}</p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Nicotine strength">
              {strengths.map((s) => (
                <button
                  key={s.mg}
                  role="radio"
                  aria-checked={mg === s.mg}
                  onClick={() => setMg(s.mg)}
                  className={`px-4 py-2 rounded-full border-2 text-sm font-bold ${mg === s.mg ? "border-[#fe3500] bg-[#fe3500] text-white" : "border-gray-300 hover:border-black"}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="font-bold text-sm mb-2">Flavor: {flavor}</p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Flavor">
              {flavors.map((f) => {
                const v = variants.find((x) => x.flavor === f && x.mg === mg);
                const isPre = v?.stockStatus === "PREORDER";
                return (
                  <button
                    key={f}
                    role="radio"
                    aria-checked={flavor === f}
                    onClick={() => setFlavor(f)}
                    className={`px-3 py-2 rounded-full border-2 text-xs md:text-sm font-semibold ${flavor === f ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"} ${isPre ? "italic" : ""}`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <p className="font-bold text-lg">Total: ${(line.price * qty).toFixed(2)}</p>
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center border-2 border-gray-200 rounded-full overflow-hidden">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 text-lg font-bold hover:bg-gray-100" aria-label="Decrease quantity">-</button>
                <span className="px-4 py-2 font-bold min-w-[2.5rem] text-center">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(99, q + 1))} className="px-4 py-2 text-lg font-bold hover:bg-gray-100" aria-label="Increase quantity">+</button>
              </div>
              <button
                onClick={handleAdd}
                disabled={cartLoading || !selected || oos}
                className="flex-1 py-3 px-6 rounded-full text-white font-bold text-sm disabled:opacity-60"
                style={{ background: preorder ? "linear-gradient(90deg, #7c3aed 0%, #a855f7 100%)" : "linear-gradient(90deg, #7c3aed 0%, #fe3500 100%)" }}
              >
                {cartLoading ? "Adding..." : oos ? "Out of Stock" : preorder ? "Pre-Order" : "Add to Cart"}
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 text-center">
              {mg === "0mg" ? "21+ only" : "21+ only - Nicotine is addictive"}
            </p>
          </div>
        </div>
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-xl font-bold mb-3">About {line.shortName}</h2>
        {line.intro.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed mb-3 text-gray-700">{p}</p>
        ))}
        <p className="text-sm leading-relaxed mb-3 text-gray-700"><strong>Best for:</strong> {line.bestFor}</p>
        <h2 className="text-xl font-bold mt-8 mb-3">Frequently asked questions</h2>
        {line.faqs.map((f) => (
          <div key={f.q} className="mb-3">
            <h3 className="font-bold text-sm">{f.q}</h3>
            <p className="text-sm text-gray-700">{f.a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
