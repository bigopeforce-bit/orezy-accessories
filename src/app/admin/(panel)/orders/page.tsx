import Link from "next/link";
import { OrderStatusSelect } from "@/components/admin/order-status";
import { listOrders } from "@/lib/db";
import { formatDate, money } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Orders" };

export default function AdminOrders() {
  const orders = listOrders();
  return (
    <>
      <div className="mb-9"><span className="eyebrow">Customer Orders</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Orders <span className="gold-gradient">Inbox.</span></h1></div>
      <div className="admin-card overflow-x-auto">
        <table className="table">
          <thead><tr><th>Reference</th><th>Customer</th><th>Items</th><th>Total</th><th>Preference</th><th>Date</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td><Link href={`/admin/orders/${o.id}`} className="link-gold">{o.code}</Link></td>
                <td><p>{o.customer_name}</p><p className="text-[.6rem] text-[#7f786c] mt-1">{o.customer_phone || o.customer_email}</p></td>
                <td>{o.items.reduce((n, i) => n + i.quantity, 0)}</td>
                <td>{money(o.subtotal)}</td>
                <td className="capitalize">{o.delivery_preference}</td>
                <td>{formatDate(o.created_at)}</td>
                <td><OrderStatusSelect id={o.id} status={o.status} /></td>
                <td><Link href={`/admin/orders/${o.id}`} className="link-gold text-xs">View →</Link></td>
              </tr>
            ))}
            {!orders.length && <tr><td colSpan={8} className="text-center py-10 text-[#7f786c]">No orders yet. New WhatsApp orders appear here automatically.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
