import { Suspense } from "react";
import { getSettings } from "@/lib/db";
import { OrderDetails } from "@/components/order-details";

export const metadata = { title: "Your Order", description: "Details of your OREZY ACCESSORIES order." };

export default function OrderPage() {
  const settings = getSettings();
  return (
    <div className="container-max py-14 sm:py-20">
      <span className="eyebrow">Thank You</span>
      <h1 className="section-title mt-4 mb-3">Your <span className="gold-gradient">Order.</span></h1>
      <Suspense fallback={<p className="text-sm text-[#9a9387]">Looking up your order…</p>}>
        <OrderDetails whatsapp={settings.contact.whatsapp} />
      </Suspense>
    </div>
  );
}
