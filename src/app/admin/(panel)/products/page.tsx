import Link from "next/link";
import { Icon } from "@/components/icons";
import { DeleteButton } from "@/components/admin/delete-button";
import { listProducts } from "@/lib/db";
import { money } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Products" };

export default function AdminProducts() {
  const products = listProducts({}, true);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
        <div><span className="eyebrow">Inventory</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Products <span className="gold-gradient">Manager.</span></h1></div>
        <Link href="/admin/products/new" className="gold-button small"><Icon name="plus" size={14} /> Add Product</Link>
      </div>
      <div className="admin-card overflow-x-auto">
        <table className="table">
          <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="flex items-center gap-3">
                    {p.images[0] && <img src={p.images[0]} alt="" className="h-12 w-10 object-cover border border-[rgba(212,175,55,.2)]" />}
                    <div><Link href={`/admin/products/${p.id}`} className="link-gold">{p.name}</Link><p className="text-[.62rem] text-[#7f786c] mt-1">{p.is_new ? "New · " : ""}{p.is_bestseller ? "Bestseller" : (!p.is_new && !p.is_bestseller ? "Signature" : "")}</p></div>
                  </div>
                </td>
                <td>{p.category_name ?? "—"}</td>
                <td>{money(p.price)}{p.compare_at_price && <span className="block text-[.62rem] text-[#7f786c] line-through">{money(p.compare_at_price)}</span>}</td>
                <td className={p.stock <= 5 ? "text-[#e7cd86]" : ""}>{p.stock}</td>
                <td><span className={`pill ${p.active ? "active" : "inactive"}`}>{p.active ? "active" : "hidden"}</span></td>
                <td><div className="flex items-center gap-3"><Link href={`/admin/products/${p.id}`} className="link-gold" title="Edit"><Icon name="edit" size={16} /></Link><DeleteButton endpoint={`/api/products/${p.id}`} /></div></td>
              </tr>
            ))}
            {!products.length && <tr><td colSpan={6} className="text-center py-10 text-[#7f786c]">No products yet. Add your first piece.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
