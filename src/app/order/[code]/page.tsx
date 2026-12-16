import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { getOrderByCode, getSettings } from "@/lib/db";
import { formatDate, money, waLink } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props) {
  const { code } = await params;
  return { title: `Order ${code}` };
}

export default async function OrderPage({ params }: Props) {
  const { code } = await params;
  const order = getOrderByCode(code.toUpperCase());
  if (!order) notFound();
  const settings = getSettings();
  const steps = ["pending", "confirmed", "processing", "shipped", "completed"];
  const current: number = order.status === "delivered" ? steps.indexOf("completed") : order.status === "cancelled" ? -1 : steps.indexOf(order.status);

  return (
    <div className="container-max py-14 sm:py-20">
      <span className="eyebrow">Thank You</span>
      <h1 className="section-title mt-4 mb-3">Order <span className="gold-gradient">{order.code}</span></h1>
      <p className="section-sub mb-10">Placed {formatDate(order.created_at)} · Status: <span className="capitalize text-[#e7cd86]">{order.status}</span></p>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-6">
          <div className="admin-card !bg-[#0f0f12]">
            <h2 className="font-serif text-2xl mb-6">Your Pieces</h2>
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-4 items-center py-3 border-b border-white/5 last:border-0">
                {item.image && <img src={item.image} alt="" className="h-16 w-14 object-cover border border-[rgba(212,175,55,.2)]" />}
                <div className="flex-1"><p className="font-serif text-lg">{item.name}</p><p className="text-xs text-[#9a9387] mt-1">{[item.color, item.size].filter(Boolean).join(" • ") || "Signature piece"} · Qty {item.quantity}</p></div>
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
          {order.status === "cancelled" && <div className="admin-card !bg-[#0f0f12]"><p className="text-sm text-[#f3a0a0]">This order was cancelled. Contact the boutique for details.</p></div>}
          <div className="admin-card !bg-[#0f0f12]">
            <p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37]">Preference</p>
            <p className="text-sm capitalize mt-2">{order.delivery_preference}</p>
            {order.address && <><p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] mt-5">Address</p><p className="text-sm leading-7 mt-2">{order.address}</p></>}
            <a
              href={waLink(settings.contact.whatsapp, `Hello OREZY, I'd like an update on order ${order.code}.`)}
              target="_blank" rel="noreferrer"
              className="outline-button small block mt-6"
            ><Icon name="whatsapp" size={15} /> Ask about this order</a>
          </div>
          <Link href="/shop" className="outline-button small block">Continue shopping</Link>
        </div>
      </div>
    </div>
  );
}
