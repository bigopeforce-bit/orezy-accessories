import { CheckoutForm } from "@/components/checkout-form";
import { getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout", description: "Complete your OREZY ACCESSORIES order on WhatsApp." };

export default function CheckoutPage() {
  const settings = getSettings();
  return (
    <div className="container-max py-12 sm:py-16">
      <span className="eyebrow">Almost Yours</span>
      <h1 className="section-title mt-4 mb-4">Complete Your <span className="gold-gradient">Order.</span></h1>
      <p className="section-sub mb-12">We&apos;ll prepare a complete order message for WhatsApp so the boutique can confirm and arrange your delivery.</p>
      <CheckoutForm whatsapp={settings.contact.whatsapp} hours={settings.contact.hours} />
    </div>
  );
}
