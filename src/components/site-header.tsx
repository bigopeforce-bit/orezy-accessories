"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { useStore } from "./store-provider";
import type { SiteSettings } from "@/lib/types";
import { asset } from "@/lib/paths";

const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?filter=new", label: "New Arrivals" },
  { href: "/shop?filter=bestsellers", label: "Best Sellers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="site-header">
      <div className="announcement">Complimentary elegance in every order &nbsp;•&nbsp; {settings.brand.slogan}</div>
      <div className="container-max flex items-center justify-between gap-4 py-3">
        <Link href="/" aria-label={settings.brand.name} className="flex items-center gap-3 shrink-0">
          <img src={asset("/brand/orezy-logo.svg")} alt="OREZY Accessories" className="h-11 w-auto sm:h-12" />
        </Link>

        <nav className="hidden xl:flex items-center gap-7">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`nav-link ${pathname === item.href ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button className="icon-btn" onClick={() => setSearchOpen((s) => !s)} aria-label="Search">
            <Icon name="search" size={17} />
          </button>
          <Link href="/wishlist" className="icon-btn hidden sm:inline-flex" aria-label="Wishlist">
            <Icon name="heart" size={17} />
            {wishlist.length > 0 && <span className="badge-dot">{wishlist.length}</span>}
          </Link>
          <Link href="/cart" className="icon-btn" aria-label="Shopping bag">
            <Icon name="bag" size={17} />
            {cartCount > 0 && <span className="badge-dot">{cartCount}</span>}
          </Link>
          <button className="icon-btn xl:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>

      {searchOpen && (
        <form
          className="border-t border-[rgba(212,175,55,.15)] bg-[#0c0c0f]"
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) {
              window.location.href = `${asset("/shop")}?q=${encodeURIComponent(query.trim())}`;
            }
          }}
        >
          <div className="container-max flex items-center gap-3 py-3">
            <Icon name="search" size={18} className="text-[#d4af37]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search handbags, watches, jewellery…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#6f6a62]"
            />
            <button type="submit" className="gold-button small">Search</button>
          </div>
        </form>
      )}

      {open && (
        <nav className="xl:hidden border-t border-[rgba(212,175,55,.15)] bg-[#0b0b0e] px-5 py-4">
          {nav.map((item) => (
            <Link key={item.label} href={item.href} className="block py-3 border-b border-white/5 text-sm tracking-wide text-[#ddd5c7]">
              {item.label}
            </Link>
          ))}
          <Link href="/wishlist" className="block py-3 text-sm tracking-wide text-[#ddd5c7] sm:hidden">Wishlist ({wishlist.length})</Link>
        </nav>
      )}
    </header>
  );
}
