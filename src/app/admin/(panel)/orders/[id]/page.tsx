import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { OrderStatusSelect } from "@/components/admin/order-status";
import { listOrders } from "@/lib/db";
import { formatDate, money, waLink } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order Details" };

export default async function AdminOrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = listOrders().find((o) => o.id === Number(id));
  if (!order) notFound();
  const whatsapp = order.customer_phone.replace(/[^0-9]/g, "");

  return (
    <>
      <Link href="/admin/orders" className="link-gold text-xs">← All orders</Link>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-9 mt-4">
        <div><span className="eyebrow">Order {order.code}</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Order <span className="gold-gradient">Details.</span></h1></div>
        <OrderStatusSelect id={order.id} status={order.status} />
      </div>
      <div className="grid xl:grid-cols-[1.5fr_1fr] gap-6">
        <section className="admin-card">
          <h2 className="font-serif text-2xl mb-5">Items</h2>
          {order.items.map((item, i) => (
            <div key={i} className="flex gap-4 items-center py-3 border-b border-white/5 last:border-0">
              {item.image && <img src={item.image} alt="" className="h-14 w-12 object-cover border border-[rgba(212,175,55,.2)]" />}
              <div className="flex-1"><p className="font-serif text-lg">{item.name}</p><p className="text-xs text-[#8f887c] mt-1">{[item.color, item.size].filter(Boolean).join(" • ") || "Signature piece"}</p></div>
              <p className="text-xs text-[#8f887c]">{item.quantity} × {money(item.price)}</p>
              <p className="font-semibold text-[#f1dfae] w-24 text-right">{money(item.price * item.quantity)}</p>
            </div>
          ))}
          <div className="hairline my-5" />
          <div className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="text-[#f1dfae]">{money(order.subtotal)}</span></div>
        </section>
        <div className="space-y-6">
          <section className="admin-card">
            <h2 className="font-serif text-2xl mb-5">Customer</h2>
            <div className="space-y-3 text-sm">
              <p><span className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] block">Name</span>{order.customer_name}</p>
              <p><span className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] block">Phone</span>{order.customer_phone || "—"}</p>
              <p><span className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] block">Email</span>{order.customer_email || "—"}</p>
              <p><span className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] block">Preference</span><span className="capitalize">{order.delivery_preference}</span></p>
              {order.address && <p><span className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] block">Address</span>{order.address}</p>}
              {order.instructions && <p><span className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] block">Instructions</span>{order.instructions}</p>}
              <p><span className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37] block">Placed</span>{formatDate(order.created_at)}</p>
            </div>
            {whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="outline-button small block mt-6"><Icon name="whatsapp" size={15} /> Message customer</a>}
          </section>
        </div>
      </div>
    </>
  );
}
