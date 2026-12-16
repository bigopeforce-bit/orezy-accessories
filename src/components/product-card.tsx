"use client";

import Link from "next/link";
import { Icon } from "./icons";
import { useStore } from "./store-provider";
import { discountPercent, money } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const discount = discountPercent(product.price, product.compare_at_price);
  const images = product.images.length ? product.images : ["/brand/orezy-logo.svg"];
  const soldOut = product.stock <= 0;

  return (
    <article className="product-card group">
      <div className="media">
        <Link href={`/product/${product.slug}`}>
          <img src={images[0]} alt={product.name} loading={priority ? "eager" : "lazy"} />
          {images[1] && <img src={images[1]} alt="" className="second" loading="lazy" />}
        </Link>
        {discount > 0 && <span className="product-tag">-{discount}%</span>}
        {product.is_new && !discount && <span className="product-tag">New</span>}
        {product.is_bestseller && !discount && !product.is_new && <span className="product-tag">Bestseller</span>}
        {soldOut && <span className="product-tag !bg-[#333] !text-white">Sold out</span>}
        <div className="product-actions">
          <button
            onClick={() => toggleWishlist(product.id)}
            className="round-action"
            aria-label="Save to wishlist"
            title="Save to wishlist"
          >
            <Icon name="heart" size={16} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
          </button>
          <Link href={`/product/${product.slug}`} className="round-action" aria-label="View product">
            <Icon name="search" size={16} />
          </Link>
        </div>
        <button
          className="quick-add"
          disabled={soldOut}
          onClick={() => addToCart(product, 1, product.colors[0], product.sizes[0])}
        >
          {soldOut ? "Currently unavailable" : "Quick Add — Bag It"}
        </button>
      </div>
      <div className="product-info">
        <p className="product-cat">{product.category_name ?? "Signature Collection"}</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="product-name hover:text-[#d4af37] transition-colors">{product.name}</h3>
        </Link>
        <p className="product-price">
          {money(product.price)}
          {product.compare_at_price && product.compare_at_price > product.price && (
            <span className="old-price">{money(product.compare_at_price)}</span>
          )}
        </p>
      </div>
    </article>
  );
}
