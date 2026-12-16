"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { Testimonial } from "@/lib/types";

const empty = { name: "", role: "", quote: "", avatar: "", active: true };

export function TestimonialManager({ initial }: { initial: Testimonial[] }) {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState<number | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(editing ? `/api/testimonials/${editing}` : "/api/testimonials", {
      method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, active: form.active ? 1 : 0 }),
    });
    if (res.ok) { setForm(empty); setEditing(null); router.refresh(); }
  }

  return (
    <div className="grid xl:grid-cols-[1fr_360px] gap-6">
      <div className="admin-card space-y-3">
        {initial.map((t) => (
          <div key={t.id} className="flex gap-4 items-start border-b border-white/5 pb-4 last:border-0">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[rgba(212,175,55,.4)] font-serif text-[#d4af37]">{t.avatar || t.name[0]}</span>
            <div className="flex-1"><p className="font-serif text-lg">{t.name} <span className="text-[.65rem] text-[#7f786c] ml-2">{t.role}</span></p><p className="text-sm text-[#aaa297] leading-6 mt-1">“{t.quote}”</p><span className={`pill ${t.active ? "active" : "inactive"} mt-2 inline-block`}>{t.active ? "active" : "hidden"}</span></div>
            <div className="flex gap-3 shrink-0">
              <button onClick={() => { setEditing(t.id); setForm({ name: t.name, role: t.role, quote: t.quote, avatar: t.avatar, active: t.active === 1 }); }} className="link-gold"><Icon name="edit" size={15} /></button>
              <button onClick={async () => { if (window.confirm("Delete this testimonial?")) { await fetch(`/api/testimonials/${t.id}`, { method: "DELETE" }); router.refresh(); } }} className="text-red-400/80"><Icon name="trash" size={15} /></button>
            </div>
          </div>
        ))}
        {!initial.length && <p className="text-sm text-[#7f786c] py-8">No testimonials yet.</p>}
      </div>
      <form onSubmit={save} className="admin-card h-fit space-y-4">
        <h2 className="font-serif text-2xl">{editing ? "Edit Testimonial" : "New Testimonial"}</h2>
        <div className="field"><label>Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div className="field"><label>Role / Location</label><input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} /></div>
        <div className="field"><label>Quote</label><textarea required value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} /></div>
        <div className="field"><label>Avatar initials</label><input value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} placeholder="AO" /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="accent-[#d4af37]" /> Show on website</label>
        <button className="gold-button block w-full">{editing ? "Save Changes" : "Add Testimonial"}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm(empty); }} className="outline-button small block w-full">Cancel</button>}
      </form>
    </div>
  );
}
