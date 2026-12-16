import type { MetadataRoute } from "next";
import { listCategories, listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL || "https://orezyaccessories.com";
  const now = new Date();
  const staticRoutes = ["", "/shop", "/about", "/contact", "/cart", "/checkout", "/wishlist", "/order/track", "/policies/privacy", "/policies/terms", "/policies/returns", "/policies/delivery"];
  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route}`, lastModified: now, changeFrequency: "weekly" as const, priority: route === "" ? 1 : 0.6 })),
    ...listCategories().map((c) => ({ url: `${base}/shop?category=${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...listProducts().map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
