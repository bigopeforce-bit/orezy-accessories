import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata = { title: "About Us", description: "The story and values behind OREZY ACCESSORIES — quality, elegance, fashion, affordability and customer satisfaction." };

const values = [
  { icon: "shield" as const, title: "Uncompromising Quality", text: "We choose materials and makers with care. Every piece is inspected before it reaches you, because luxury is in the details you can feel." },
  { icon: "crown" as const, title: "Quiet Elegance", text: "Our designs are confident without being loud. They are made to complement you, not compete with you — today and for years to come." },
  { icon: "sparkle" as const, title: "Modern Fashion", text: "We follow the rhythm of the season while keeping the silhouettes that last. OREZY is contemporary, never disposable." },
  { icon: "tag" as const, title: "Considered Affordability", text: "Exceptional style should be within reach. We work directly with our makers so that craftsmanship remains accessible." },
  { icon: "heart" as const, title: "Customer Satisfaction", text: "Your experience matters as much as the piece itself. From first message to final delivery, we are personally invested." },
  { icon: "star" as const, title: "Truly Unique Pieces", text: "We curate in small runs. An OREZY accessory is a detail that makes your look unmistakably your own." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative border-b border-[rgba(212,175,55,.18)] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85" alt="OREZY editorial" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/90 to-[#08080a]/40" />
        <div className="container-max relative section-pad">
          <span className="eyebrow">Our Story</span>
          <h1 className="section-title mt-5 max-w-2xl">The Art of <span className="gold-gradient">Being Remembered.</span></h1>
          <p className="section-sub mt-6">OREZY ACCESSORIES was born from a simple belief: the details are never small. A watch, a bag, a pair of earrings — these are the pieces that tell your story before you speak.</p>
        </div>
      </section>

      <section className="section-pad container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden border border-[rgba(212,175,55,.35)] p-2">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1100&q=85" alt="Luxury accessories editorial" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-2 sm:right-6 w-48 bg-[#0c0c0f] border border-[rgba(212,175,55,.4)] p-5 text-center">
              <p className="font-serif text-4xl gold-gradient">OA</p>
              <p className="text-[.6rem] tracking-[.2em] uppercase mt-2 text-[#b7b0a3]">Style • Trend • Elegance</p>
            </div>
          </div>
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title mt-4">A Boutique With <span className="gold-gradient">A Point of View.</span></h2>
            <div className="space-y-5 text-sm leading-8 text-[#b9b1a3] mt-7">
              <p>OREZY is a curated accessories house for people who understand that style is a language. We bring together handbags, watches, jewellery, sunglasses and the finishing touches that turn an outfit into a statement.</p>
              <p>Our collections are intentionally edited. We would rather offer a hundred pieces we love than a thousand we don&apos;t. Each one is chosen for its craft, its character and the confidence it gives the person wearing it.</p>
              <p>We believe luxury should feel personal. That is why every OREZY order is handled with care and why our team is always available on WhatsApp to help you find exactly the right piece.</p>
            </div>
            <Link href="/shop" className="gold-button mt-8">Discover the Collection <Icon name="arrow" size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#0c0c0f] border-y border-[rgba(212,175,55,.14)]">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="eyebrow center">What We Stand For</span>
            <h2 className="section-title mt-4">The OREZY <span className="gold-gradient">Promise.</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {values.map((v) => (
              <div key={v.title} className="border border-[rgba(212,175,55,.18)] p-7 hover:border-[rgba(212,175,55,.5)] transition">
                <Icon name={v.icon} size={26} className="text-[#d4af37]" />
                <h3 className="font-serif text-2xl mt-5">{v.title}</h3>
                <p className="text-sm leading-7 text-[#9f978b] mt-3">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad container-max text-center">
        <Icon name="crown" size={32} className="mx-auto text-[#d4af37]" />
        <h2 className="section-title mt-5">Your Signature <span className="gold-gradient">Awaits.</span></h2>
        <p className="section-sub mx-auto mt-4">Find the piece that feels like it was always yours.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-7">
          <Link href="/shop" className="gold-button">Shop the Collection <Icon name="arrow" size={15} /></Link>
          <Link href="/contact" className="outline-button">Talk to Us</Link>
        </div>
      </section>
    </>
  );
}
