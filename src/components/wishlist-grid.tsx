"use client";

import Link from "next/link";
import { Icon } from "./icons";
import { ProductCard } from "./product-card";
import { useStore } from "./store-provider";
import type { Product } from "@/lib/types";

export function WishlistGrid({ products }: { products: Product[] }) {
  const { wishlist } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  if (!saved.length) {
    return (
      <div className="border border-[rgba(212,175,55,.18)] py-20 text-center">
        <Icon name="heart" size={36} className="mx-auto text-[#d4af37]" />
        <p className="font-serif text-3xl mt-5">Nothing saved yet.</p>
        <p className="text-sm text-[#9a9387] mt-3">Tap the heart on any piece to keep it here for later.</p>
        <Link href="/shop" className="gold-button mt-7">Explore the Collection</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
      {saved.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
