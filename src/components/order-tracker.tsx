"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { money, formatDate } from "@/lib/utils";
import type { Order } from "@/lib/types";

export function OrderTracker() {
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function track(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(""); setOrder(null);
    try {
      const res = await fetch(`/api/orders?code=${encodeURIComponent(code.trim())}`);
      if (!res.ok) { setError("No order found with that reference. Please check and try again."); return; }
      setOrder((await res.json()) as Order);
    } catch {
      setError("Couldn't look up that order right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={track} className="flex flex-col sm:flex-row gap-3 max-w-xl">
        <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. ORE-XXXXXX-XXXX" className="flex-1 bg-transparent border-b border-[rgba(212,175,55,.4)] py-3 text-sm outline-none focus:border-[#d4af37] placeholder:text-[#6f6a62]" />
        <button className="gold-button small" disabled={loading}>{loading ? "Checking…" : "Track Order"} <Icon name="arrow" size={14} /></button>
      </form>
      {error && <p className="text-sm text-red-400 mt-5">{error}</p>}
      {order && (
        <div className="mt-8 border border-[rgba(212,175,55,.3)] p-7 max-w-2xl">
          <div className="flex flex-wrap justify-between gap-4 items-center">
            <div><p className="text-[.62rem] uppercase tracking-[.18em] text-[#d4af37]">Reference</p><p className="font-serif text-2xl mt-1">{order.code}</p></div>
            <span className={`pill ${order.status}`}>{order.status}</span>
          </div>
          <div className="hairline my-6" />
          <div className="grid sm:grid-cols-2 gap-4 text-sm mb-6">
            <p className="text-[#9a9387]">Placed <span className="block text-[#efe6d3] mt-1">{formatDate(order.created_at)}</span></p>
            <p className="text-[#9a9387]">Preference <span className="block text-[#efe6d3] mt-1 capitalize">{order.delivery_preference}</span></p>
          </div>
          <div className="space-y-2">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm"><span className="text-[#b7b0a3]">{item.quantity} × {item.name}</span><span>{money(item.price * item.quantity)}</span></div>
            ))}
          </div>
          <div className="hairline my-5" />
          <div className="flex justify-between font-semibold"><span>Subtotal</span><span className="text-[#f1dfae]">{money(order.subtotal)}</span></div>
          <Link href={`/order/${order.code}`} className="outline-button small block mt-6">View full order →</Link>
        </div>
      )}
    </>
  );
}
