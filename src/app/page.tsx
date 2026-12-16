import Link from "next/link";
import { Icon } from "@/components/icons";
import { Hero } from "@/components/hero";
import { ProductGrid } from "@/components/product-grid";
import { Testimonials } from "@/components/testimonials";
import { NewsletterForm } from "@/components/newsletter-form";
import { LoadingScreen } from "@/components/loading-screen";
import { getSettings, listCategories, listProducts, listTestimonials } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSettings();
  const categories = listCategories(false).slice(0, 8);
  const featured = listProducts({ bestsellers: true, limit: 4 });
  const newest = listProducts({ newOnly: true, limit: 4 });
  const sale = listProducts({ onSale: true, limit: 4 });
  const testimonials = listTestimonials();

  return (
    <>
      <LoadingScreen />
      <Hero banners={settings.banners} />

      <section className="border-y border-[rgba(212,175,55,.16)] bg-[#0c0c0f]">
        <div className="container-max grid grid-cols-2 lg:grid-cols-4 gap-px">
          {[
            { icon: "crown" as const, title: "Curated Luxury", text: "Hand-selected pieces" },
            { icon: "shield" as const, title: "Assured Quality", text: "Made to be kept" },
            { icon: "truck" as const, title: "Doorstep Service", text: "Order on WhatsApp" },
            { icon: "sparkle" as const, title: "Signature Style", text: "Uniquely yours" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-4 px-5 py-7">
              <span className="text-[#d4af37]"><Icon name={f.icon} size={24} /></span>
              <div><p className="text-xs font-semibold uppercase tracking-[.12em]">{f.title}</p><p className="text-[.7rem] text-[#8f887c] mt-1">{f.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="section-pad container-max">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
          <div>
            <span className="eyebrow">The Collections</span>
            <h2 className="section-title mt-4">Find Your <span className="gold-gradient">Signature Piece.</span></h2>
          </div>
          <Link href="/shop#categories" className="outline-button small">View All Collections <Icon name="arrow" size={14} /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/shop?category=${cat.slug}`} className="group relative aspect-[4/5] overflow-hidden border border-[rgba(212,175,55,.16)]">
              <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110 opacity-75 group-hover:opacity-90" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-serif text-xl leading-tight text-[#f5ead0]">{cat.name}</p>
                <span className="mt-2 inline-flex items-center gap-2 text-[.6rem] uppercase tracking-[.2em] text-[#d4af37]">Explore <Icon name="arrow" size={13} className="transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-pad container-max">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
          <div><span className="eyebrow">Most Loved</span><h2 className="section-title mt-4">The <span className="gold-gradient">Bestsellers.</span></h2></div>
          <Link href="/shop?filter=bestsellers" className="outline-button small">Shop Bestsellers <Icon name="arrow" size={14} /></Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="relative overflow-hidden border-y border-[rgba(212,175,55,.2)]">
        <img src={settings.banners[1]?.image || settings.banners[0]?.image} alt="OREZY editorial" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/85 to-[#08080a]/30" />
        <div className="container-max relative section-pad">
          <div className="max-w-xl">
            <span className="eyebrow">The House of OREZY</span>
            <h2 className="section-title mt-5">Accessories are the <span className="gold-gradient">final word.</span></h2>
            <p className="section-sub mt-5">We believe the smallest details leave the longest impression. Every OREZY piece is chosen for its craft, its character and the quiet confidence it gives the woman or man who wears it.</p>
            <Link href="/about" className="gold-button mt-8">Our Story <Icon name="arrow" size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section-pad container-max">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
          <div><span className="eyebrow">Just Landed</span><h2 className="section-title mt-4">New <span className="gold-gradient">Arrivals.</span></h2></div>
          <Link href="/shop?filter=new" className="outline-button small">See What&apos;s New <Icon name="arrow" size={14} /></Link>
        </div>
        <ProductGrid products={newest} />
      </section>

      {sale.length > 0 && (
        <section className="section-pad bg-[#0d0d10] border-y border-[rgba(212,175,55,.12)]">
          <div className="container-max">
            <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
              <div><span className="eyebrow">Special Offers</span><h2 className="section-title mt-4">A Little More <span className="gold-gradient">Luxury.</span></h2><p className="section-sub mt-3">Selected signature pieces at exceptional prices. While they last.</p></div>
              <Link href="/shop?filter=sale" className="gold-button small">Shop the Edit <Icon name="arrow" size={14} /></Link>
            </div>
            <ProductGrid products={sale} />
          </div>
        </section>
      )}

      <section className="section-pad container-max">
        <span className="eyebrow center block text-center">Kind Words</span>
        <h2 className="section-title text-center mt-4 mb-12">Loved by <span className="gold-gradient">Our Community.</span></h2>
        <Testimonials items={testimonials} />
      </section>

      <section className="section-pad border-t border-[rgba(212,175,55,.15)] bg-[#0c0c0f]">
        <div className="container-max">
          <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
            <div><span className="eyebrow">The OREZY World</span><h2 className="section-title mt-4">Follow the <span className="gold-gradient">Story.</span></h2></div>
            <span className="text-sm text-[#9a9387]">@orezyaccessories</span>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4">
            {settings.gallery.map((g, i) => (
              <div key={i} className="relative group aspect-square overflow-hidden border border-[rgba(212,175,55,.14)]">
                <img src={g.image} alt={g.caption} loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                  <span className="text-[.65rem] text-[#f1dfae]">{g.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad container-max">
        <div className="marble border border-[rgba(212,175,55,.3)] p-8 sm:p-14 text-center">
          <Icon name="crown" size={34} className="mx-auto text-[#d4af37]" />
          <h2 className="section-title mt-5">Join the OREZY <span className="gold-gradient">Circle.</span></h2>
          <p className="section-sub mx-auto mt-4">Be first to discover new collections, private offers and styling notes. No noise, only elegance.</p>
          <div className="flex justify-center mt-7"><NewsletterForm /></div>
        </div>
      </section>
    </>
  );
}
