"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "./icons";
import { formatDate, money, waLink } from "@/lib/utils";
import { getLocalOrder } from "@/lib/local-orders";
import type { Order } from "@/lib/types";

const steps = ["pending", "confirmed", "processing", "shipped", "completed"];

export function OrderDetails({ whatsapp }: { whatsapp: string }) {
  const params = useSearchParams();
  const code = params.get("code") ?? "";
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => setOrder(getLocalOrder(code) ?? null), [code]);

  if (order === undefined) return <p className="text-sm text-[#9a9387]">Looking up your order…</p>;

  if (!order) {
    return (
      <div className="border border-[rgba(212,175,55,.18)] py-16 text-center">
        <Icon name="search" size={34} className="mx-auto text-[#d4af37]" />
        <p className="font-serif text-2xl mt-4">We couldn&apos;t find that order on this device.</p>
        <p className="text-sm text-[#9a9387] mt-3">Orders prepared in this browser are saved here. You can also find your reference in the WhatsApp conversation with the boutique.</p>
        <Link href="/order/track" className="gold-button small mt-6">Track an order</Link>
      </div>
    );
  }

  const current = order.status === "delivered" ? steps.indexOf("completed") : order.status === "cancelled" ? -1 : steps.indexOf(order.status);

  return (
    <>
      <p className="section-sub mb-10">Reference <span className="text-[#e7cd86]">{order.code}</span> · Placed {formatDate(order.created_at)} · Status: <span className="capitalize text-[#e7cd86]">{order.status}</span></p>
      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-6">
          <div className="admin-card !bg-[#0f0f12]">
            <h2 className="font-serif text-2xl mb-6">Your Pieces</h2>
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-4 items-center py-3 border-b border-white/5 last:border-0">
                {item.image && <img src={item.image} alt="" className="h-16 w-14 object-cover border border-[rgba(212,175,55,.2)]" />}
                <div className="flex-1">
                  <p className="font-serif text-lg">{item.name}</p>
                  <p className="text-xs text-[#9a9387] mt-1">{[item.color, item.size].filter(Boolean).join(" • ") || "Signature piece"} · Qty {item.quantity}</p>
                </div>
                <p className="font-semibold text-[#f1dfae]">{money(item.price * item.quantity)}</p>
              </div>
            ))}
            <div className="hairline my-5" />
            <div className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="text-[#f1dfae]">{money(order.subtotal)}</span></div>
            <p className="text-xs text-[#857e72] mt-3">Any delivery charges are confirmed separately by the boutique on WhatsApp.</p>
          </div>
          {order.instructions && (
            <div className="admin-card !bg-[#0f0f12]"><p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37]">Your instructions</p><p className="text-sm leading-7 mt-3">{order.instructions}</p></div>
          )}
        </div>
        <div className="space-y-6">
          {current >= 0 && (
            <div className="admin-card !bg-[#0f0f12]">
              <h2 className="font-serif text-2xl mb-6">Progress</h2>
              <div className="space-y-5">
                {steps.map((s, i) => (
                  <div key={s} className="flex items-center gap-4">
                    <span className={`grid h-8 w-8 place-items-center rounded-full border text-xs ${i <= current ? "border-[#d4af37] bg-[rgba(212,175,55,.15)] text-[#d4af37]" : "border-white/15 text-[#666]"}`}>
                      {i <= current ? <Icon name="check" size={14} /> : i + 1}
                    </span>
                    <span className={`text-sm capitalize ${i <= current ? "text-[#efe6d3]" : "text-[#6f6a62]"}`}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="admin-card !bg-[#0f0f12]">
            <p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37]">Preference</p>
            <p className="text-sm capitalize mt-2">{order.delivery_preference}</p>
            {order.address && <><p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] mt-5">Address</p><p className="text-sm leading-7 mt-2">{order.address}</p></>}
            <a href={waLink(whatsapp, `Hello OREZY, I'd like an update on order ${order.code}.`)} target="_blank" rel="noreferrer" className="outline-button small block mt-6">
              <Icon name="whatsapp" size={15} /> Ask about this order
            </a>
          </div>
          <Link href="/shop" className="outline-button small block">Continue shopping</Link>
        </div>
      </div>
    </>
  );
}
