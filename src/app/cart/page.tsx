"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { useStore } from "@/components/store-provider";
import { money } from "@/lib/utils";

export default function CartPage() {
  const { cart, subtotal, updateQuantity, removeFromCart, cartCount } = useStore();

  return (
    <div className="container-max py-12 sm:py-16 min-h-[60vh]">
      <span className="eyebrow">Your Selection</span>
      <h1 className="section-title mt-4 mb-10">Shopping <span className="gold-gradient">Bag.</span></h1>

      {cart.length === 0 ? (
        <div className="border border-[rgba(212,175,55,.18)] py-20 text-center">
          <Icon name="bag" size={38} className="mx-auto text-[#d4af37]" />
          <p className="font-serif text-3xl mt-5">Your bag is waiting.</p>
          <p className="text-sm text-[#9a9387] mt-3">Discover the pieces that will define your signature style.</p>
          <Link href="/shop" className="gold-button mt-7">Continue Shopping <Icon name="arrow" size={15} /></Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          <div>
            {cart.map((line) => (
              <div key={line.key} className="cart-row">
                <Link href={`/product/${line.slug}`} className="aspect-[4/5] overflow-hidden border border-[rgba(212,175,55,.15)]">
                  <img src={line.image} alt={line.name} className="h-full w-full object-cover" />
                </Link>
                <div className="min-w-0">
                  <Link href={`/product/${line.slug}`} className="font-serif text-lg hover:text-[#d4af37] transition">{line.name}</Link>
                  <p className="text-[.7rem] text-[#9a9387] mt-1">
                    {[line.color, line.size].filter(Boolean).join(" • ") || "Signature piece"}
                  </p>
                  <p className="text-sm font-semibold text-[#f1dfae] mt-2">{money(line.price)}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="qty">
                      <button onClick={() => updateQuantity(line.key, line.quantity - 1)} aria-label="Decrease"><Icon name="minus" size={13} /></button>
                      <span>{line.quantity}</span>
                      <button onClick={() => updateQuantity(line.key, line.quantity + 1)} aria-label="Increase"><Icon name="plus" size={13} /></button>
                    </div>
                    <button onClick={() => removeFromCart(line.key)} className="text-[.68rem] text-[#9a9387] hover:text-red-400 flex items-center gap-1"><Icon name="trash" size={14} /> Remove</button>
                  </div>
                </div>
                <p className="font-semibold text-[#f1dfae] self-start">{money(line.price * line.quantity)}</p>
              </div>
            ))}
            <Link href="/shop" className="inline-flex items-center gap-2 mt-7 text-sm text-[#d4af37] hover:text-[#f1dfae]">
              <Icon name="arrow" size={15} className="rotate-180" /> Continue shopping
            </Link>
          </div>

          <aside className="marble border border-[rgba(212,175,55,.25)] p-7 h-fit sticky top-28">
            <h2 className="font-serif text-2xl mb-6">Order Summary</h2>
            <div className="flex justify-between text-sm text-[#b7b0a3] mb-3"><span>Items ({cartCount})</span><span>{money(subtotal)}</span></div>
            <div className="hairline my-5" />
            <div className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="text-[#f1dfae]">{money(subtotal)}</span></div>
            <p className="text-[.7rem] text-[#8d8579] leading-6 mt-4">Delivery details and any applicable charges are confirmed directly with OREZY on WhatsApp before your order is finalised.</p>
            <Link href="/checkout" className="gold-button block mt-6">Order on WhatsApp <Icon name="whatsapp" size={16} /></Link>
            <Link href="/wishlist" className="outline-button small block mt-3">Save for later</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
