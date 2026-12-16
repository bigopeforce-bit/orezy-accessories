"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import type { SiteSettings } from "@/lib/types";

export function SettingsForm({ initial }: { initial: SiteSettings }) {
  const router = useRouter();
  const [settings, setSettings] = useState(initial);
  const [message, setMessage] = useState("");

  const setGroup = (group: keyof SiteSettings, key: string, value: unknown) =>
    setSettings((s) => ({ ...s, [group]: { ...(s[group] as object), [key]: value } }) as SiteSettings);

  async function save(e: React.FormEvent) {
    e.preventDefault(); setMessage("");
    const res = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(settings) });
    if (res.ok) { setMessage("Settings saved. Refresh the website to see changes."); router.refresh(); }
    else setMessage("Could not save settings.");
  }

  const field = (group: keyof SiteSettings, key: string, label: string, placeholder = "") => (
    <div className="field" key={key}>
      <label>{label}</label>
      <input value={(settings[group] as unknown as Record<string, string>)[key] ?? ""} placeholder={placeholder}
        onChange={(e) => setGroup(group, key, e.target.value)} />
    </div>
  );

  return (
    <form onSubmit={save} className="space-y-6">
      <section className="admin-card">
        <h2 className="font-serif text-2xl mb-5">Brand & SEO</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {field("brand", "name", "Business name")}
          {field("brand", "slogan", "Slogan")}
          <div className="sm:col-span-2">{field("brand", "description", "Description")}</div>
          {field("seo", "title", "SEO title")}
          {field("seo", "description", "SEO description")}
          <div className="sm:col-span-2">{field("seo", "keywords", "SEO keywords")}</div>
        </div>
      </section>

      <section className="admin-card">
        <h2 className="font-serif text-2xl mb-5">Contact & Store</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {field("contact", "whatsapp", "WhatsApp number")}
          {field("contact", "phone", "Phone number")}
          {field("contact", "email", "Email address")}
          {field("contact", "hours", "Opening hours")}
          <div className="sm:col-span-2">{field("contact", "address", "Store address (leave blank to hide)")}</div>
          <div className="sm:col-span-2">{field("contact", "mapEmbedUrl", "Google Maps embed URL (optional)")}</div>
        </div>
      </section>

      <section className="admin-card">
        <h2 className="font-serif text-2xl mb-5">Social Media Links</h2>
        <p className="text-xs text-[#8f887c] mb-5">Leave blank to hide an icon. Links are shown across the boutique.</p>
        <div className="grid sm:grid-cols-2 gap-5">
          {field("socials", "instagram", "Instagram URL")}
          {field("socials", "facebook", "Facebook URL")}
          {field("socials", "tiktok", "TikTok URL")}
          {field("socials", "youtube", "YouTube URL")}
          {field("socials", "whatsapp", "WhatsApp URL")}
        </div>
      </section>

      <section className="admin-card">
        <div className="flex items-center justify-between mb-5"><h2 className="font-serif text-2xl">Homepage Banners</h2><button type="button" onClick={() => setSettings((s) => ({ ...s, banners: [...s.banners, { id: `hero-${Date.now()}`, eyebrow: "", title: "", subtitle: "", image: "", ctaLabel: "Shop Now", ctaHref: "/shop" }] }))} className="outline-button small"><Icon name="plus" size={14} /> Add banner</button></div>
        <div className="space-y-5">
          {settings.banners.map((banner, i) => (
            <div key={banner.id} className="border border-[rgba(212,175,55,.16)] p-5">
              <div className="flex justify-between mb-4"><p className="text-xs uppercase tracking-[.16em] text-[#d4af37]">Banner {i + 1}</p><button type="button" onClick={() => setSettings((s) => ({ ...s, banners: s.banners.filter((_, x) => x !== i) }))} className="text-red-400/80"><Icon name="trash" size={15} /></button></div>
              <div className="grid sm:grid-cols-2 gap-4">
                {["eyebrow", "title", "subtitle", "image", "ctaLabel", "ctaHref"].map((key) => (
                  <div className="field" key={key}><label>{key}</label><input value={(banner as unknown as Record<string, string>)[key] ?? ""} onChange={(e) => setSettings((s) => ({ ...s, banners: s.banners.map((b, x) => x === i ? { ...b, [key]: e.target.value } : b) }))} /></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-card">
        <h2 className="font-serif text-2xl mb-5">Promotion & Gallery</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <label className="flex items-center gap-2 text-sm col-span-full"><input type="checkbox" checked={settings.promotion.active} onChange={(e) => setGroup("promotion", "active", e.target.checked)} className="accent-[#d4af37]" /> Show special offers section</label>
          {field("promotion", "label", "Promotion label")}
          {field("promotion", "title", "Promotion title")}
          <div className="sm:col-span-2">{field("promotion", "description", "Promotion text")}</div>
          {field("promotion", "code", "Promotion code")}
        </div>
        <div className="mt-6 border-t border-white/5 pt-5">
          <div className="flex justify-between mb-4"><p className="text-sm">Social gallery (6 images)</p><button type="button" onClick={() => setSettings((s) => ({ ...s, gallery: [...s.gallery, { image: "", caption: "" }] }))} className="link-gold text-xs">Add image</button></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {settings.gallery.map((g, i) => (
              <div key={i} className="flex gap-2 items-start">
                <div className="flex-1 space-y-2"><input value={g.image} placeholder="Image URL" onChange={(e) => setSettings((s) => ({ ...s, gallery: s.gallery.map((x, n) => n === i ? { ...x, image: e.target.value } : x) }))} className="w-full bg-white/5 border border-[rgba(212,175,55,.22)] px-3 py-2 text-xs outline-none" /><input value={g.caption} placeholder="Caption" onChange={(e) => setSettings((s) => ({ ...s, gallery: s.gallery.map((x, n) => n === i ? { ...x, caption: e.target.value } : x) }))} className="w-full bg-white/5 border border-[rgba(212,175,55,.22)] px-3 py-2 text-xs outline-none" /></div>
                <button type="button" onClick={() => setSettings((s) => ({ ...s, gallery: s.gallery.filter((_, n) => n !== i) }))} className="text-red-400/80 mt-2"><Icon name="close" size={15} /></button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        {message && <p className="text-xs text-[#e7cd86]">{message}</p>}
        <button className="gold-button"><Icon name="check" size={16} /> Save All Settings</button>
      </div>
    </form>
  );
}
