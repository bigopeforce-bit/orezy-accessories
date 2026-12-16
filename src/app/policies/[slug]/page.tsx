import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSettings } from "@/lib/db";


type Props = { params: Promise<{ slug: string }> };

const pages: Record<string, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    intro: "At OREZY ACCESSORIES, your privacy matters. This policy explains what information we collect and how we use it when you browse our boutique or place an order on WhatsApp.",
    sections: [
      { h: "Information we collect", p: "We collect the details you give us when you place an order or contact us — such as your name, email address, phone number, delivery address and the items you selected. We also use local storage in your browser to remember your shopping bag and wishlist." },
      { h: "How we use it", p: "Your information is used to prepare and fulfil your order, respond to your enquiries, and improve your experience with the boutique. We do not sell your personal information." },
      { h: "WhatsApp", p: "When you place an order, the order details you enter are placed into a WhatsApp message that you choose to send to OREZY ACCESSORIES. That message is handled by WhatsApp under its own privacy terms." },
      { h: "Your choices", p: "You can clear your shopping bag and wishlist at any time from your browser. To request access to or deletion of information you have sent us, contact us via WhatsApp or the contact form." },
      { h: "Changes", p: "We may update this policy as the boutique evolves. The current version is always available on this page." },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "These terms govern your use of the OREZY ACCESSORIES website and the orders you place through WhatsApp.",
    sections: [
      { h: "Using the boutique", p: "You may browse our collections, save pieces to your wishlist and prepare orders for WhatsApp. Please provide accurate details when you contact us or place an order." },
      { h: "Orders and confirmation", p: "Submitting an order on this website prepares a message for WhatsApp. Your order is confirmed only once the message is sent to OREZY ACCESSORIES and the boutique confirms availability, price and delivery details in reply." },
      { h: "Pricing", p: "Displayed prices are indicative and may be updated by the administrator. Final pricing, including any delivery charges, is confirmed by the boutique before payment or dispatch." },
      { h: "Availability", p: "Stock levels are indicative. If an item is unavailable, we will let you know and offer alternatives where possible." },
      { h: "Intellectual property", p: "The OREZY name, monogram, branding and editorial content belong to OREZY ACCESSORIES and may not be reproduced without permission." },
    ],
  },
  returns: {
    title: "Return & Refund Policy",
    intro: "We want you to love every piece you receive from OREZY ACCESSORIES. If something isn't right, we're here to help.",
    sections: [
      { h: "Reporting an issue", p: "Contact us on WhatsApp as soon as you receive your order if an item is damaged, faulty or not what you expected. Include your order reference and photographs where possible." },
      { h: "Eligibility", p: "Returns are considered for unworn, unused items in their original packaging. Exceptions apply to personalised or beauty items where hygiene is a factor." },
      { h: "Resolution", p: "Once we have reviewed your request, we will confirm whether a replacement, exchange or refund is appropriate and tell you the next steps. Specific timeframes are confirmed by the boutique at the time of your order." },
      { h: "Refunds", p: "Approved refunds are processed using the method confirmed between you and OREZY ACCESSORIES. We do not invent or impose payment methods; all arrangements are discussed directly with you." },
    ],
  },
  delivery: {
    title: "Delivery Information",
    intro: "OREZY ACCESSORIES arranges delivery and collection directly with each customer through WhatsApp, so your order is handled personally.",
    sections: [
      { h: "Placing an order", p: "Add the pieces you love to your bag, then complete the order form. We will generate a full order message for WhatsApp containing your items, quantities, prices, preference and address." },
      { h: "Delivery or collection", p: "Choose delivery and provide your address, or choose collection. Our team will confirm availability, any applicable charges and timing in the WhatsApp conversation." },
      { h: "Delivery charges", p: "Delivery fees are not assumed or invented on this website. They are confirmed by OREZY ACCESSORIES based on your location and the details of your order." },
      { h: "Keeping track", p: "Every order receives a reference shown after you place it. You can use that reference on the Track an Order page and in your conversations with the boutique." },
      { h: "Questions", p: "For anything about an existing order, message us on WhatsApp with your order reference. Boutique hours are shown on our Contact page." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  return { title: page?.title ?? "Information", description: page?.intro };
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  const settings = getSettings();

  return (
    <div className="container-max py-14 sm:py-20 max-w-4xl">
      <span className="eyebrow">OREZY Information</span>
      <h1 className="section-title mt-4 mb-5">{page.title}</h1>
      <p className="section-sub mb-12">{page.intro}</p>
      <div className="space-y-4">
        {page.sections.map((s, i) => (
          <section key={s.h} className="border border-[rgba(212,175,55,.16)] p-7">
            <p className="text-[.62rem] tracking-[.2em] uppercase text-[#d4af37]">{String(i + 1).padStart(2, "0")}</p>
            <h2 className="font-serif text-2xl mt-2 mb-3">{s.h}</h2>
            <p className="text-sm leading-8 text-[#aaa297]">{s.p}</p>
          </section>
        ))}
      </div>
      <div className="mt-10 border border-[rgba(212,175,55,.3)] p-7 text-center">
        <p className="font-serif text-2xl">Still have a question?</p>
        <p className="text-sm text-[#9a9387] mt-2">Reach the boutique on WhatsApp at {settings.contact.whatsapp}.</p>
      </div>
    </div>
  );
}
