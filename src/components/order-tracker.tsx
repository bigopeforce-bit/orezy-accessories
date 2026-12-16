"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { money, formatDate, waLink } from "@/lib/utils";
import { getLocalOrder } from "@/lib/local-orders";
import type { Order } from "@/lib/types";

export function OrderTracker({ whatsapp }: { whatsapp?: string }) {
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  function track(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOrder(null);
    const found = getLocalOrder(code);
    if (!found) {
      setError("No order with that reference was found in this browser. If you ordered on another device, message us on WhatsApp with your reference.");
      return;
    }
    setOrder(found);
  }

  return (
    <>
      <form onSubmit={track} className="flex flex-col sm:flex-row gap-3 max-w-xl">
        <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. ORE-XXXXXX-XXXX" className="flex-1 bg-transparent border-b border-[rgba(212,175,55,.4)] py-3 text-sm outline-none focus:border-[#d4af37] placeholder:text-[#6f6a62]" />
        <button className="gold-button small">Track Order <Icon name="arrow" size={14} /></button>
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
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Link href={`/order?code=${order.code}`} className="outline-button small">View full order →</Link>
            {whatsapp && <a href={waLink(whatsapp, `Hello OREZY, I'd like an update on order ${order.code}.`)} target="_blank" rel="noreferrer" className="outline-button small"><Icon name="whatsapp" size={14} /> Ask about this order</a>}
          </div>
        </div>
      )}
    </>
  );
}
