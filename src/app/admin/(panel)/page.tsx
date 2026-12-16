import Link from "next/link";
import { Icon } from "@/components/icons";
import { getStats, listMessages, listOrders, listProducts } from "@/lib/db";
import { formatDate, money } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin Overview" };

export default function AdminDashboard() {
  const stats = getStats();
  const orders = listOrders().slice(0, 6);
  const lowStock = listProducts({}, true).filter((p) => p.stock <= 5).slice(0, 5);
  const messages = listMessages().slice(0, 3) as { id: number; name: string; subject: string; message: string }[];

  const cards = [
    { label: "Total products", value: stats.totalProducts, icon: "box" as const },
    { label: "Total orders", value: stats.totalOrders, icon: "bag" as const },
    { label: "Pending orders", value: stats.pendingOrders, icon: "clock" as const },
    { label: "Completed orders", value: stats.completedOrders, icon: "check" as const },
    { label: "Recorded revenue", value: money(stats.revenue), icon: "chart" as const },
    { label: "Categories", value: stats.categories, icon: "menu-book" as const },
  ];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
        <div><span className="eyebrow">Welcome back</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Boutique <span className="gold-gradient">Overview.</span></h1></div>
        <Link href="/admin/products/new" className="gold-button small"><Icon name="plus" size={14} /> Add Product</Link>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-9">
        {cards.map((c) => (
          <div key={c.label} className="stat-card flex items-center justify-between gap-4">
            <div><p className="text-[.62rem] uppercase tracking-[.16em] text-[#8f887c]">{c.label}</p><p className="font-serif text-3xl mt-2 text-[#f1dfae]">{c.value}</p></div>
            <Icon name={c.icon} size={26} className="text-[#d4af37] shrink-0" />
          </div>
        ))}
      </div>

      <div className="grid xl:grid-cols-[1.5fr_1fr] gap-6">
        <section className="admin-card">
          <div className="flex items-center justify-between mb-5"><h2 className="font-serif text-2xl">Recent Orders</h2><Link href="/admin/orders" className="link-gold text-xs">View all →</Link></div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Reference</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td><Link href={`/admin/orders/${o.id}`} className="link-gold">{o.code}</Link></td>
                    <td>{o.customer_name}</td><td>{formatDate(o.created_at)}</td><td>{money(o.subtotal)}</td>
                    <td><span className={`pill ${o.status}`}>{o.status}</span></td>
                  </tr>
                ))}
                {!orders.length && <tr><td colSpan={5} className="text-center py-8 text-[#7f786c]">No orders yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-6">
          <section className="admin-card">
            <div className="flex items-center justify-between mb-5"><h2 className="font-serif text-2xl">Low Stock</h2><Link href="/admin/products" className="link-gold text-xs">Manage →</Link></div>
            {lowStock.length ? lowStock.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 text-sm">
                <span className="truncate pr-3">{p.name}</span><span className="text-[#e7cd86] shrink-0">{p.stock} left</span>
              </div>
            )) : <p className="text-sm text-[#7f786c]">All products have healthy stock.</p>}
          </section>
          <section className="admin-card">
            <div className="flex items-center justify-between mb-5"><h2 className="font-serif text-2xl">Latest Messages</h2><Link href="/admin/messages" className="link-gold text-xs">View all →</Link></div>
            {messages.length ? messages.map((m) => (
              <div key={m.id} className="py-2 border-b border-white/5 last:border-0">
                <p className="text-sm">{m.name} <span className="text-[#7f786c]">· {m.subject || "Enquiry"}</span></p>
                <p className="text-xs text-[#8f887c] truncate mt-1">{m.message}</p>
              </div>
            )) : <p className="text-sm text-[#7f786c]">No messages yet.</p>}
          </section>
        </div>
      </div>
    </>
  );
}
