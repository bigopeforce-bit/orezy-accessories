import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { PurchasePanel } from "@/components/purchase-panel";
import { ProductGrid } from "@/components/product-grid";
import { getProductBySlug, getSettings, listProducts } from "@/lib/db";
import { asset } from "@/lib/paths";


type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: { images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const settings = getSettings();
  const related = listProducts({ category: product.category_slug, limit: 4 }).filter((p) => p.id !== product.id);

  return (
    <div className="container-max py-8 sm:py-12">
      <nav className="flex items-center gap-2 text-[.68rem] text-[#857e72] mb-8">
        <Link href="/" className="hover:text-[#d4af37]">Home</Link><span>/</span>
        <Link href="/shop" className="hover:text-[#d4af37]">Shop</Link><span>/</span>
        {product.category_slug && <><Link href={`/shop?category=${product.category_slug}`} className="hover:text-[#d4af37]">{product.category_name}</Link><span>/</span></>}
        <span className="text-[#d4af37]">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <div className="border border-[rgba(212,175,55,.2)] bg-[#101013] aspect-[4/5] overflow-hidden">
            <img src={product.images[0] || asset("/brand/orezy-logo.svg")} alt={product.name} className="h-full w-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2 mt-2">
              {product.images.slice(1, 5).map((image, i) => (
                <div key={i} className="aspect-square overflow-hidden border border-[rgba(212,175,55,.14)] bg-[#101013]">
                  <img src={image} alt={`${product.name} view ${i + 2}`} className="h-full w-full object-cover hover:scale-110 transition duration-500" loading="lazy" />
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="lg:pt-6">
          <PurchasePanel product={product} whatsapp={settings.contact.whatsapp} />
        </div>
      </div>

      <section className="mt-20 grid lg:grid-cols-3 gap-8 border-t border-[rgba(212,175,55,.15)] pt-12">
        <div className="lg:col-span-2">
          <h2 className="font-serif text-3xl mb-5">The Details</h2>
          <p className="text-sm leading-8 text-[#bdb5a7]">{product.description}</p>
          <div className="grid sm:grid-cols-2 gap-4 mt-8 text-sm">
            <div className="border border-[rgba(212,175,55,.16)] p-4"><p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37]">Collection</p><p className="mt-2">{product.category_name ?? "OREZY Signature"}</p></div>
            <div className="border border-[rgba(212,175,55,.16)] p-4"><p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37]">Availability</p><p className="mt-2">{product.stock > 0 ? `${product.stock} pieces available` : "Currently unavailable"}</p></div>
            {product.colors.length > 0 && <div className="border border-[rgba(212,175,55,.16)] p-4"><p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37]">Colours</p><p className="mt-2">{product.colors.join(", ")}</p></div>}
            {product.sizes.length > 0 && <div className="border border-[rgba(212,175,55,.16)] p-4"><p className="text-[.62rem] uppercase tracking-[.16em] text-[#d4af37]">Sizes</p><p className="mt-2">{product.sizes.join(", ")}</p></div>}
          </div>
        </div>
        <div className="marble border border-[rgba(212,175,55,.2)] p-6 h-fit">
          <Icon name="sparkle" size={26} className="text-[#d4af37]" />
          <h3 className="font-serif text-2xl mt-4">The OREZY Promise</h3>
          <p className="text-sm leading-7 text-[#a9a196] mt-3">Every piece is selected for quality, elegance and the way it makes you feel. If you need assistance, our team is always a WhatsApp message away.</p>
          <a href={`https://wa.me/${settings.contact.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" className="outline-button small block mt-5">Contact the boutique</a>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between mb-8">
            <h2 className="section-title">You May Also <span className="gold-gradient">Love.</span></h2>
            <Link href="/shop" className="outline-button small">View all</Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
