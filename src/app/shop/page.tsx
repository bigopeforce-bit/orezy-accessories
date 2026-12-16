import Link from "next/link";
import { Icon } from "@/components/icons";
import { ProductGrid } from "@/components/product-grid";
import { getSettings, listCategories, listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

type Params = Promise<{ category?: string; q?: string; filter?: string; sort?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const settings = getSettings();
  if (params.category) {
    const cat = listCategories().find((c) => c.slug === params.category);
    if (cat) return { title: cat.name, description: cat.description || settings.seo.description };
  }
  return { title: "Shop the Collection", description: settings.seo.description };
}

export default async function ShopPage({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const settings = getSettings();
  const categories = listCategories(false);
  const products = listProducts({
    category: params.category,
    search: params.q,
    sort: params.sort,
    newOnly: params.filter === "new",
    bestsellers: params.filter === "bestsellers",
    onSale: params.filter === "sale",
  });

  const activeCategory = categories.find((c) => c.slug === params.category);

  return (
    <>
      <section className="relative border-b border-[rgba(212,175,55,.2)] py-16 sm:py-20 marble">
        <div className="container-max">
          <span className="eyebrow">The Boutique</span>
          <h1 className="section-title mt-4">{activeCategory ? activeCategory.name : "Shop the Collection"}</h1>
          <p className="section-sub mt-4">{activeCategory?.description || "Discover hand-selected accessories that define elegance — each piece chosen to become part of your signature style."}</p>
        </div>
      </section>

      <div className="container-max py-10">
        <div id="categories" className="flex flex-wrap gap-2 mb-8">
          <Link href="/shop" className={`pill ${!params.category ? "active" : "inactive"} !px-4 !py-2`}>All Pieces</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/shop?category=${c.slug}`} className={`pill ${params.category === c.slug ? "active" : "inactive"} !px-4 !py-2`}>{c.name}</Link>
          ))}
        </div>

        <div className="hairline mb-8" />

        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-28">
              <h2 className="text-xs tracking-[.22em] uppercase text-[#d4af37] mb-5">Refine</h2>
              <form method="get" action="/shop" className="space-y-5">
                {params.category && <input type="hidden" name="category" value={params.category} />}
                <div className="field">
                  <label htmlFor="q">Search pieces</label>
                  <input id="q" name="q" defaultValue={params.q ?? ""} placeholder="e.g. gold watch" />
                </div>
                <div className="field">
                  <label htmlFor="filter">Collection</label>
                  <select id="filter" name="filter" defaultValue={params.filter ?? ""}>
                    <option value="">All products</option>
                    <option value="new">New arrivals</option>
                    <option value="bestsellers">Best sellers</option>
                    <option value="sale">Special offers</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="sort">Sort by</label>
                  <select id="sort" name="sort" defaultValue={params.sort ?? "featured"}>
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                    <option value="name">Name: A–Z</option>
                  </select>
                </div>
                <button className="gold-button small block" type="submit"><Icon name="filter" size={14} /> Apply Filters</button>
                <Link href="/shop" className="block text-center text-xs text-[#9a9387] hover:text-[#d4af37]">Clear all filters</Link>
              </form>

              <div className="mt-10 border border-[rgba(212,175,55,.2)] p-5">
                <Icon name="whatsapp" size={22} className="text-[#d4af37]" />
                <p className="mt-3 font-serif text-lg">Need help choosing?</p>
                <p className="text-xs leading-6 text-[#9a9387] mt-2">Our style advisors are one message away on WhatsApp.</p>
                <a
                  href={`https://wa.me/${settings.contact.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello OREZY, I'd like some help choosing an accessory.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button small block mt-4"
                >Chat with us</a>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6 text-xs text-[#9a9387]">
              <span>Showing <strong className="text-[#f1dfae]">{products.length}</strong> {products.length === 1 ? "piece" : "pieces"}</span>
              <span>{settings.brand.slogan}</span>
            </div>
            <ProductGrid products={products} />
            {products.length === 0 && (
              <div className="text-center py-20 border border-[rgba(212,175,55,.15)]">
                <Icon name="search" size={32} className="mx-auto text-[#d4af37]" />
                <p className="font-serif text-2xl mt-4">Nothing matched your search.</p>
                <p className="text-sm text-[#9a9387] mt-2">Try another word or clear your filters.</p>
                <Link href="/shop" className="gold-button small mt-6">View all pieces</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
