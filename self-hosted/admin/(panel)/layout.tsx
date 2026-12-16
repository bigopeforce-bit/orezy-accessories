import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { LogoutButton } from "@/components/admin/logout-button";

const links: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin", label: "Overview", icon: "chart" },
  { href: "/admin/products", label: "Products", icon: "box" },
  { href: "/admin/categories", label: "Categories", icon: "menu-book" },
  { href: "/admin/orders", label: "Orders", icon: "bag" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "star" },
  { href: "/admin/messages", label: "Messages", icon: "message" },
  { href: "/admin/settings", label: "Site Settings", icon: "settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link href="/admin" className="flex items-center gap-3 px-2 mb-8">
          <img src="/brand/orezy-logo.svg" alt="OREZY" className="h-11" />
        </Link>
        <p className="px-3 mb-3 text-[.58rem] uppercase tracking-[.25em] text-[#6f6a62]">Administration</p>
        <nav className="space-y-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="admin-link">
              <Icon name={l.icon} size={17} /> {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 border-t border-[rgba(212,175,55,.16)] pt-6 px-2">
          <p className="text-sm text-[#efe6d3]">{admin.name}</p>
          <p className="text-[.65rem] text-[#877f73] mt-1 break-all">{admin.email}</p>
          <Link href="/" target="_blank" className="admin-link mt-4 !px-2"><Icon name="arrow" size={16} /> View website</Link>
          <LogoutButton />
        </div>
      </aside>
      <div className="min-w-0 p-5 sm:p-9">{children}</div>
    </div>
  );
}
