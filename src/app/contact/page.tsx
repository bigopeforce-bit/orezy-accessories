import { Icon } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contact Us", description: "Contact OREZY ACCESSORIES on WhatsApp, phone or through our enquiry form." };

export default function ContactPage() {
  const { contact, socials } = getSettings();
  const wa = contact.whatsapp.replace(/[^0-9]/g, "");
  const mapUrl = contact.mapEmbedUrl.trim();

  return (
    <>
      <section className="relative border-b border-[rgba(212,175,55,.18)] py-16 sm:py-20 marble">
        <div className="container-max">
          <span className="eyebrow">We&apos;re Here</span>
          <h1 className="section-title mt-4">Talk to <span className="gold-gradient">OREZY.</span></h1>
          <p className="section-sub mt-4">Questions about a piece, an order or your signature style? Our team is always a message away.</p>
        </div>
      </section>

      <div className="container-max py-14 grid lg:grid-cols-[380px_1fr] gap-12">
        <div className="space-y-4">
          <div className="admin-card !bg-[#0f0f12]">
            <Icon name="crown" size={24} className="text-[#d4af37]" />
            <h2 className="font-serif text-2xl mt-4">OREZY ACCESSORIES</h2>
            <p className="text-[.65rem] tracking-[.22em] uppercase text-[#d4af37] mt-2">Style • Trend • Elegance</p>
          </div>
          <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="admin-card !bg-[#0f0f12] flex items-start gap-4 hover:border-[#d4af37] transition">
            <Icon name="whatsapp" size={22} className="text-[#d4af37] shrink-0 mt-1" />
            <div><p className="text-[.62rem] uppercase tracking-[.16em] text-[#8d8579]">WhatsApp & Phone</p><p className="mt-2 text-sm">{contact.whatsapp}</p><p className="text-xs text-[#d4af37] mt-2">Message us →</p></div>
          </a>
          <a href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`} className="admin-card !bg-[#0f0f12] flex items-start gap-4 hover:border-[#d4af37] transition">
            <Icon name="phone" size={22} className="text-[#d4af37] shrink-0 mt-1" />
            <div><p className="text-[.62rem] uppercase tracking-[.16em] text-[#8d8579]">Call the boutique</p><p className="mt-2 text-sm">{contact.phone}</p></div>
          </a>
          <div className="admin-card !bg-[#0f0f12] flex items-start gap-4">
            <Icon name="clock" size={22} className="text-[#d4af37] shrink-0 mt-1" />
            <div><p className="text-[.62rem] uppercase tracking-[.16em] text-[#8d8579]">Opening hours</p><p className="mt-2 text-sm">{contact.hours}</p></div>
          </div>
          {contact.address && (
            <div className="admin-card !bg-[#0f0f12] flex items-start gap-4">
              <Icon name="pin" size={22} className="text-[#d4af37] shrink-0 mt-1" />
              <div><p className="text-[.62rem] uppercase tracking-[.16em] text-[#8d8579]">Visit us</p><p className="mt-2 text-sm leading-7">{contact.address}</p></div>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            {[
              { url: socials.instagram, icon: "instagram" as const, label: "Instagram" },
              { url: socials.facebook, icon: "facebook" as const, label: "Facebook" },
              { url: socials.tiktok, icon: "tiktok" as const, label: "TikTok" },
              { url: socials.youtube, icon: "youtube" as const, label: "YouTube" },
              { url: socials.whatsapp, icon: "whatsapp" as const, label: "WhatsApp" },
            ].filter((s) => s.url).map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="social-icon" aria-label={s.label}><Icon name={s.icon} size={17} /></a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-3xl mb-7">Send Us a <span className="gold-gradient">Message.</span></h2>
          <ContactForm />
        </div>
      </div>

      {mapUrl && (
        <section className="container-max pb-14">
          <h2 className="font-serif text-3xl mb-6">Find <span className="gold-gradient">Us.</span></h2>
          <div className="border border-[rgba(212,175,55,.25)] overflow-hidden aspect-[16/9]">
            <iframe src={mapUrl} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="OREZY location" />
          </div>
        </section>
      )}
    </>
  );
}
