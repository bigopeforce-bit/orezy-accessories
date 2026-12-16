"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { useStore } from "./store-provider";
import { money, waLink } from "@/lib/utils";

export function CheckoutForm({ whatsapp, hours }: { whatsapp: string; hours: string }) {
  const { cart, subtotal, clearCart } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preference, setPreference] = useState("delivery");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState<{ code: string; url: string } | null>(null);

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!cart.length) { setError("Your bag is empty."); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          customer_email: email,
          customer_phone: phone,
          items: cart.map((l) => ({ productId: l.productId, name: l.name, price: l.price, quantity: l.quantity, color: l.color, size: l.size, image: l.image })),
          subtotal,
          delivery_preference: preference,
          address,
          instructions,
        }),
      });
      if (!res.ok) throw new Error("Could not record your order");
      const data = (await res.json()) as { code: string };

      const lines = cart.map((l, i) =>
        `${i + 1}. ${l.name}${l.color || l.size ? ` (${[l.color, l.size].filter(Boolean).join(" • ")})` : ""}\n   Qty: ${l.quantity} × ${money(l.price)} = ${money(l.price * l.quantity)}`
      ).join("\n");
      const message = [
        "*OREZY ACCESSORIES — NEW ORDER*",
        `Order reference: ${data.code}`,
        "",
        `*Customer*`,
        `Name: ${name}`,
        phone ? `Phone: ${phone}` : "",
        email ? `Email: ${email}` : "",
        "",
        "*Items*",
        lines,
        "",
        `Subtotal: ${money(subtotal)}`,
        `Preference: ${preference === "delivery" ? "Delivery" : "Collection"}`,
        ...(preference === "delivery" && address ? [`Delivery address: ${address}`] : []),
        ...(instructions ? [`Additional instructions: ${instructions}`] : []),
        "",
        "Please confirm availability and any delivery details. Thank you!",
      ].filter((line) => line !== "").join("\n");

      const url = waLink(whatsapp, message);
      window.open(url, "_blank", "noopener,noreferrer");
      setPlaced({ code: data.code, url });
    } catch {
      setError("We couldn't complete that step. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (placed) {
    return (
      <div className="marble border border-[rgba(212,175,55,.35)] p-8 sm:p-12 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#d4af37] text-[#d4af37]"><Icon name="check" size={30} /></div>
        <h2 className="font-serif text-3xl mt-6">Your order is ready.</h2>
        <p className="text-sm text-[#b7b0a3] mt-3 leading-7">Your WhatsApp conversation has opened with the complete order message. Send it to finalise with the boutique.</p>
        <p className="text-xs tracking-[.2em] uppercase text-[#d4af37] mt-6">Reference {placed.code}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <a href={placed.url} target="_blank" rel="noreferrer" className="gold-button"><Icon name="whatsapp" size={16} /> Reopen WhatsApp</a>
          <button onClick={clearCart} className="outline-button"><Icon name="check" size={16} /> Message sent — clear my bag</button>
        </div>
        <Link href={`/order/${placed.code}`} className="block mt-6 text-xs text-[#9a9387] hover:text-[#d4af37]">Track this order →</Link>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="border border-[rgba(212,175,55,.18)] py-16 text-center">
        <Icon name="bag" size={34} className="mx-auto text-[#d4af37]" />
        <p className="font-serif text-2xl mt-4">There&apos;s nothing in your bag yet.</p>
        <Link href="/shop" className="gold-button small mt-6">Browse the collection</Link>
      </div>
    );
  }

  return (
    <form onSubmit={placeOrder} className="grid lg:grid-cols-[1fr_380px] gap-10">
      <div className="space-y-8">
        <section className="admin-card !bg-[#0f0f12]">
          <h2 className="font-serif text-2xl mb-6">Your Details</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="field"><label htmlFor="name">Full name *</label><input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></div>
            <div className="field"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234…" /></div>
            <div className="field sm:col-span-2"><label htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
          </div>
        </section>

        <section className="admin-card !bg-[#0f0f12]">
          <h2 className="font-serif text-2xl mb-6">How would you like your order?</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            {[{ value: "delivery", label: "Delivery", icon: "truck" as const }, { value: "collection", label: "Collection", icon: "pin" as const }].map((o) => (
              <button type="button" key={o.value} onClick={() => setPreference(o.value)} className={`flex items-center gap-3 border px-5 py-4 flex-1 text-left transition ${preference === o.value ? "border-[#d4af37] bg-[rgba(212,175,55,.08)]" : "border-white/12"}`}>
                <Icon name={o.icon} size={20} className="text-[#d4af37]" />
                <span className="text-sm">{o.label}</span>
              </button>
            ))}
          </div>
          {preference === "delivery" && (
            <div className="field mt-6"><label htmlFor="address">Delivery address *</label><textarea id="address" required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, city, state, landmarks…" /></div>
          )}
          <div className="field mt-6"><label htmlFor="instructions">Additional instructions</label><textarea id="instructions" value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Anything the OREZY team should know…" /></div>
        </section>
      </div>

      <aside className="marble border border-[rgba(212,175,55,.28)] p-7 h-fit sticky top-28">
        <h2 className="font-serif text-2xl mb-6">Your Order</h2>
        <div className="space-y-3 mb-6">
          {cart.map((l) => (
            <div key={l.key} className="flex justify-between gap-3 text-xs">
              <span className="text-[#b7b0a3]">{l.quantity} × {l.name}</span>
              <span className="text-[#f1dfae] shrink-0">{money(l.price * l.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="hairline mb-5" />
        <div className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="text-[#f1dfae]">{money(subtotal)}</span></div>
        <p className="text-[.7rem] text-[#8d8579] leading-6 mt-4">Delivery fees and final details are confirmed by OREZY on WhatsApp. Your bag stays intact until you&apos;ve sent your order.</p>
        {error && <p className="text-xs text-red-400 mt-4">{error}</p>}
        <button type="submit" disabled={busy} className="gold-button block mt-6">
          <Icon name="whatsapp" size={16} /> {busy ? "Preparing…" : "Order on WhatsApp"}
        </button>
        <p className="text-center text-[.65rem] text-[#857e72] mt-4">Boutique hours: {hours}</p>
        <Link href="/cart" className="block text-center text-xs text-[#9a9387] hover:text-[#d4af37] mt-4">← Back to bag</Link>
      </aside>
    </form>
  );
}
