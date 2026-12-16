import { Suspense } from "react";
import { getSettings, listCategories, listProducts } from "@/lib/db";
import { ShopBrowser } from "@/components/shop-browser";

export const metadata = { title: "Shop the Collection", description: "Discover hand-selected luxury accessories from OREZY ACCESSORIES." };

export default function ShopPage() {
  const settings = getSettings();
  const categories = listCategories(false);
  const products = listProducts();

  return (
    <Suspense fallback={<div className="container-max py-20 text-sm text-[#9a9387]">Opening the boutique…</div>}>
      <ShopBrowser products={products} categories={categories} settings={settings} />
    </Suspense>
  );
}
