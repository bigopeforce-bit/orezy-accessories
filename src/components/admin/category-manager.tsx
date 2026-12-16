"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { Category } from "@/lib/types";

const empty = { name: "", description: "", image: "", active: true };

export function CategoryManager({ initial }: { initial: Category[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(initial);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    const res = await fetch(editing ? `/api/categories/${editing}` : "/api/categories", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, active: form.active ? 1 : 0 }),
    });
    if (res.ok) { setForm(empty); setEditing(null); router.refresh(); }
    else setMessage("Could not save this category.");
  }

  async function move(id: number, direction: -1 | 1) {
    const i = rows.findIndex((r) => r.id === id);
    const j = i + direction;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    setRows(next);
    await fetch("/api/categories", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids: next.map((r) => r.id) }) });
    router.refresh();
  }

  async function remove(id: number) {
    if (!window.confirm("Delete this category? Products will become uncategorised.")) return;
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) { setRows((r) => r.filter((x) => x.id !== id)); router.refresh(); }
  }

  return (
    <div className="grid xl:grid-cols-[1fr_360px] gap-6">
      <div className="admin-card overflow-x-auto">
        <table className="table">
          <thead><tr><th>Order</th><th>Category</th><th>Products</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map((c, i) => (
              <tr key={c.id}>
                <td><div className="flex gap-1"><button onClick={() => move(c.id, -1)} className="text-[#8f887c] hover:text-[#d4af37]">↑</button><button onClick={() => move(c.id, 1)} className="text-[#8f887c] hover:text-[#d4af37]">↓</button></div></td>
                <td><div className="flex items-center gap-3">{c.image && <img src={c.image} alt="" className="h-10 w-10 object-cover" />}<div><p>{c.name}</p><p className="text-[.6rem] text-[#7f786c] mt-1">/{c.slug}</p></div></div></td>
                <td>{c.product_count ?? 0}</td>
                <td><span className={`pill ${c.active ? "active" : "inactive"}`}>{c.active ? "active" : "hidden"}</span></td>
                <td><div className="flex gap-3"><button onClick={() => { setEditing(c.id); setForm({ name: c.name, description: c.description, image: c.image, active: c.active === 1 }); }} className="link-gold"><Icon name="edit" size={15} /></button><button onClick={() => remove(c.id)} className="text-red-400/80"><Icon name="trash" size={15} /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={save} className="admin-card h-fit space-y-4">
        <h2 className="font-serif text-2xl">{editing ? "Edit Category" : "New Category"}</h2>
        <div className="field"><label>Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div className="field"><label>Description</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div className="field"><label>Image URL</label><input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://…" /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="accent-[#d4af37]" /> Active</label>
        {message && <p className="text-xs text-red-400">{message}</p>}
        <button className="gold-button block w-full">{editing ? "Save Changes" : "Add Category"}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm(empty); }} className="outline-button small block w-full">Cancel</button>}
      </form>
    </div>
  );
}
