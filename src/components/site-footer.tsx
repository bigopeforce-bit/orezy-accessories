import Link from "next/link";
import { Icon } from "./icons";
import { NewsletterForm } from "./newsletter-form";
import type { SiteSettings } from "@/lib/types";
import { asset } from "@/lib/paths";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const socials = [
    { key: "instagram", icon: "instagram" as const, url: settings.socials.instagram },
    { key: "facebook", icon: "facebook" as const, url: settings.socials.facebook },
    { key: "tiktok", icon: "tiktok" as const, url: settings.socials.tiktok },
    { key: "youtube", icon: "youtube" as const, url: settings.socials.youtube },
    { key: "whatsapp", icon: "whatsapp" as const, url: settings.socials.whatsapp },
  ].filter((s) => s.url);

  return (
    <footer className="marble border-t border-[rgba(212,175,55,.25)] mt-24">
      <div className="container-max section-pad pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <img src={asset("/brand/orezy-logo.svg")} alt={settings.brand.name} className="h-16 w-auto mb-5" />
            <p className="text-sm text-[#b0a99c] leading-7 max-w-sm">{settings.brand.description}</p>
            <p className="mt-4 text-xs tracking-[.22em] uppercase text-[#d4af37]">{settings.brand.slogan}</p>
            <div className="flex gap-3 mt-6">
              {socials.length ? socials.map((s) => (
                <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className="social-icon" aria-label={s.key}>
                  <Icon name={s.icon} size={17} />
                </a>
              )) : (
                <span className="text-xs text-[#7c756a]">Follow OREZY — links coming soon.</span>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[.22em] uppercase text-[#d4af37] mb-5">Explore</h4>
            <ul className="space-y-3 text-sm text-[#b7b0a3]">
              <li><Link href="/shop" className="hover:text-[#d4af37] transition">All Products</Link></li>
              <li><Link href="/shop?filter=new" className="hover:text-[#d4af37] transition">New Arrivals</Link></li>
              <li><Link href="/shop?filter=bestsellers" className="hover:text-[#d4af37] transition">Best Sellers</Link></li>
              <li><Link href="/about" className="hover:text-[#d4af37] transition">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-[#d4af37] transition">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[.22em] uppercase text-[#d4af37] mb-5">Customer Care</h4>
            <ul className="space-y-3 text-sm text-[#b7b0a3]">
              <li><Link href="/policies/delivery" className="hover:text-[#d4af37] transition">Delivery Information</Link></li>
              <li><Link href="/policies/returns" className="hover:text-[#d4af37] transition">Returns & Refunds</Link></li>
              <li><Link href="/policies/privacy" className="hover:text-[#d4af37] transition">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="hover:text-[#d4af37] transition">Terms & Conditions</Link></li>
              <li><Link href="/order/track" className="hover:text-[#d4af37] transition">Track an Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[.22em] uppercase text-[#d4af37] mb-5">The OREZY Letter</h4>
            <p className="text-sm text-[#b0a99c] leading-7 mb-5">First access to new collections, private offers and style notes.</p>
            <NewsletterForm whatsapp={settings.contact.whatsapp} />
            <div className="mt-7 text-sm text-[#b7b0a3] space-y-2">
              <a href={`https://wa.me/${settings.contact.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#d4af37]"><Icon name="whatsapp" size={16} /> {settings.contact.whatsapp}</a>
              <p className="flex items-center gap-2"><Icon name="clock" size={16} /> {settings.contact.hours}</p>
              {settings.contact.address && <p className="flex items-start gap-2"><Icon name="pin" size={16} /> {settings.contact.address}</p>}
            </div>
          </div>
        </div>

        <div className="hairline my-10" />
        <div className="flex flex-col sm:flex-row justify-between gap-3 text-xs text-[#777166]">
          <p>© {new Date().getFullYear()} {settings.brand.name}. All rights reserved.</p>
          <p>Crafted with elegance. {settings.brand.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
