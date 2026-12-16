import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] grid place-items-center px-5 text-center marble">
      <div>
        <p className="font-serif text-8xl gold-gradient">404</p>
        <span className="eyebrow mt-4">A wrong turn</span>
        <h1 className="section-title mt-4">This piece has <span className="gold-gradient">moved.</span></h1>
        <p className="section-sub mx-auto mt-4">The page you were looking for isn&apos;t here. Let&apos;s get you back to the collection.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/" className="gold-button">Return Home <Icon name="arrow" size={15} /></Link>
          <Link href="/shop" className="outline-button">Browse the Boutique</Link>
        </div>
      </div>
    </div>
  );
}
