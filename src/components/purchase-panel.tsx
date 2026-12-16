"use client";

import { useState } from "react";
import { Icon } from "./icons";
import { useStore } from "./store-provider";
import { money, waLink } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function PurchasePanel({ product, whatsapp }: { product: Product; whatsapp: string }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const soldOut = product.stock <= 0;

  return (
    <div>
      <p className="product-cat">{product.category_name ?? "OREZY Signature"}</p>
      <h1 className="font-serif text-4xl sm:text-5xl leading-tight mt-3">{product.name}</h1>
      <div className="flex items-center gap-3 mt-5">
        <span className="text-2xl font-semibold text-[#f1dfae]">{money(product.price)}</span>
        {product.compare_at_price && product.compare_at_price > product.price && (
          <span className="text-base text-[#837c70] line-through">{money(product.compare_at_price)}</span>
        )}
      </div>
      <div className="hairline my-7" />
      <p className="text-sm leading-8 text-[#bdb5a7]">{product.description || "A considered OREZY piece, selected for its enduring elegance."}</p>

      {product.colors.length > 0 && (
        <div className="mt-7">
          <p className="text-xs uppercase tracking-[.18em] text-[#d4af37] mb-3">Colour: <span className="text-[#eee2c5] normal-case tracking-normal">{color}</span></p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} className={`px-4 py-2 text-xs border transition ${color === c ? "border-[#d4af37] bg-[rgba(212,175,55,.12)] text-[#f1dfae]" : "border-white/15 text-[#a9a196] hover:border-[#d4af37]"}`}>{c}</button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div className="mt-6">
          <p className="text-xs uppercase tracking-[.18em] text-[#d4af37] mb-3">Size: <span className="text-[#eee2c5] normal-case tracking-normal">{size}</span></p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)} className={`min-w-11 px-4 py-2 text-xs border transition ${size === s ? "border-[#d4af37] bg-[rgba(212,175,55,.12)] text-[#f1dfae]" : "border-white/15 text-[#a9a196] hover:border-[#d4af37]"}`}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-7 flex items-center gap-5 text-xs">
        <span className={`pill ${soldOut ? "cancelled" : product.stock <= 5 ? "pending" : "active"}`}>
          {soldOut ? "Out of stock" : product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}
        </span>
        <span className="text-[#8d8579]">Ships with care from OREZY</span>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <div className="qty !h-[52px]">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Icon name="minus" size={15} /></button>
          <span className="!w-10 text-sm">{quantity}</span>
          <button onClick={() => setQuantity(Math.min(product.stock || 1, quantity + 1))} aria-label="Increase quantity"><Icon name="plus" size={15} /></button>
        </div>
        <button
          className="gold-button flex-1 !py-4"
          disabled={soldOut}
          onClick={() => addToCart(product, quantity, color || undefined, size || undefined)}
        >
          <Icon name="bag" size={16} /> {soldOut ? "Currently Unavailable" : "Add to Bag"}
        </button>
        <button
          onClick={() => toggleWishlist(product.id)}
          className="icon-btn !w-[52px] !h-[52px] !rounded-none"
          aria-label="Save to wishlist"
        >
          <Icon name="heart" size={19} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
        </button>
      </div>

      <a
        href={waLink(whatsapp, `Hello OREZY, I'd like to know more about ${product.name} (${money(product.price)}).`)}
        target="_blank"
        rel="noreferrer"
        className="outline-button block mt-3"
      >
        <Icon name="whatsapp" size={16} /> Ask about this piece on WhatsApp
      </a>

      <div className="grid grid-cols-3 gap-3 mt-9 border-t border-[rgba(212,175,55,.15)] pt-7 text-center">
        {[{ icon: "shield" as const, label: "Quality assured" }, { icon: "box" as const, label: "Signature packaging" }, { icon: "truck" as const, label: "Careful delivery" }].map((f) => (
          <div key={f.label}>
            <Icon name={f.icon} size={20} className="mx-auto text-[#d4af37]" />
            <p className="text-[.62rem] text-[#9a9387] mt-2">{f.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
