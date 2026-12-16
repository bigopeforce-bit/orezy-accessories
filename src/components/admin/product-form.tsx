"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Category, Product } from "@/lib/types";

type Props = { categories: Category[]; product?: Product };

export function ProductForm({ categories, product }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: product?.name ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    compare_at_price: product?.compare_at_price?.toString() ?? "",
    category_id: product?.category_id?.toString() ?? "",
    images: product?.images ?? [],
    colors: product?.colors ?? [],
    sizes: product?.sizes ?? [],
    stock: product?.stock?.toString() ?? "0",
    is_new: product?.is_new === 1,
    is_bestseller: product?.is_bestseller === 1,
    active: product?.active !== 0,
  });
  const [colorText, setColorText] = useState((product?.colors ?? []).join(", "));
  const [sizeText, setSizeText] = useState((product?.sizes ?? []).join(", "));
  const [url, setUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const set = (key: keyof typeof form, value: string | boolean | string[]) =>
    setForm((f) => ({ ...f, [key]: value }) as typeof f);

  async function upload(file: File) {
    setUploading(true); setMessage("");
    const data = new FormData(); data.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: data });
      if (!res.ok) throw new Error();
      const { url: uploaded } = (await res.json()) as { url: string };
      set("images", [...form.images, uploaded]);
    } catch { setMessage("Upload failed. Use an image URL instead."); }
    finally { setUploading(false); }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMessage("");
    const payload = {
      ...form,
      images: form.images,
      colors: colorText.split(",").map((s) => s.trim()).filter(Boolean),
      sizes: sizeText.split(",").map((s) => s.trim()).filter(Boolean),
      price: Number(form.price),
      compare_at_price: form.compare_at_price ? Number(form.compare_at_price) : null,
      category_id: form.category_id ? Number(form.category_id) : null,
      stock: Number(form.stock),
    };
    try {
      const res = await fetch(product ? `/api/products/${product.id}` : "/api/products", {
        method: product ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      router.push("/admin/products");
      router.refresh();
    } catch { setMessage("Could not save this product. Check the fields and try again."); setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="grid xl:grid-cols-[1.4fr_1fr] gap-6">
      <div className="space-y-6">
        <section className="admin-card">
          <h2 className="font-serif text-2xl mb-5">Product Details</h2>
          <div className="space-y-5">
            <div className="field"><label>Product name *</label><input required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Aurelia Leather Tote" /></div>
            <div className="field"><label>Description</label><textarea value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Describe the piece, materials and feeling…" /></div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="field"><label>Price *</label><input required type="number" min="0" step="0.01" value={form.price} onChange={(e) => set("price", e.target.value)} /></div>
              <div className="field"><label>Compare-at price (optional)</label><input type="number" min="0" step="0.01" value={form.compare_at_price} onChange={(e) => set("compare_at_price", e.target.value)} /></div>
              <div className="field"><label>Category</label><select value={form.category_id} onChange={(e) => set("category_id", e.target.value)}><option value="">Uncategorised</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
              <div className="field"><label>Stock quantity</label><input type="number" min="0" value={form.stock} onChange={(e) => set("stock", e.target.value)} /></div>
              <div className="field"><label>Colours (comma separated)</label><input value={colorText} onChange={(e) => setColorText(e.target.value)} placeholder="Black, Champagne, Gold" /></div>
              <div className="field"><label>Sizes / variations</label><input value={sizeText} onChange={(e) => setSizeText(e.target.value)} placeholder="S, M, L" /></div>
            </div>
          </div>
        </section>

        <section className="admin-card">
          <h2 className="font-serif text-2xl mb-5">Product Images</h2>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <label className="outline-button small cursor-pointer"><Icon name="image" size={15} /> {uploading ? "Uploading…" : "Upload image"}<input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} /></label>
            <div className="flex flex-1 gap-2"><input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Or paste an image URL" className="flex-1 bg-white/5 border border-[rgba(212,175,55,.22)] px-3 text-sm outline-none" /><button type="button" onClick={() => { if (url.trim()) { set("images", [...form.images, url.trim()]); setUrl(""); } }} className="dark-button">Add</button></div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {form.images.map((image, i) => (
              <div key={i} className="relative aspect-square border border-[rgba(212,175,55,.2)] overflow-hidden">
                <img src={image} alt="" className="h-full w-full object-cover" />
                <button type="button" onClick={() => set("images", form.images.filter((_, x) => x !== i))} className="absolute top-1 right-1 grid h-6 w-6 place-items-center bg-black/80 text-red-400"><Icon name="close" size={13} /></button>
              </div>
            ))}
            {!form.images.length && <p className="col-span-4 text-sm text-[#7f786c]">No images yet. Upload at least one for the best presentation.</p>}
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="admin-card">
          <h2 className="font-serif text-2xl mb-5">Visibility</h2>
          {[{ key: "active" as const, label: "Active (visible in shop)" }, { key: "is_new" as const, label: "New arrival" }, { key: "is_bestseller" as const, label: "Best seller" }].map((o) => (
            <label key={o.key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 cursor-pointer">
              <span className="text-sm">{o.label}</span>
              <input type="checkbox" checked={form[o.key] as boolean} onChange={(e) => set(o.key, e.target.checked)} className="h-4 w-4 accent-[#d4af37]" />
            </label>
          ))}
        </section>
        <section className="admin-card">
          <h2 className="font-serif text-2xl mb-3">Save</h2>
          <p className="text-xs text-[#8f887c] leading-6 mb-5">Changes appear on the live website as soon as you save.</p>
          {message && <p className="text-xs text-red-400 mb-4">{message}</p>}
          <button className="gold-button block w-full" disabled={busy}><Icon name="check" size={16} /> {busy ? "Saving…" : product ? "Save Changes" : "Create Product"}</button>
          <Link href="/admin/products" className="outline-button small block mt-3">Cancel</Link>
        </section>
      </div>
    </form>
  );
}
