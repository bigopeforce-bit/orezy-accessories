import { OrderTracker } from "@/components/order-tracker";
import { getSettings } from "@/lib/db";

export const metadata = { title: "Track Your Order", description: "Check the status of your OREZY ACCESSORIES order." };

export default function TrackPage() {
  const settings = getSettings();
  return (
    <div className="container-max py-14 sm:py-20 min-h-[60vh]">
      <span className="eyebrow">Order Status</span>
      <h1 className="section-title mt-4 mb-4">Track Your <span className="gold-gradient">Order.</span></h1>
      <p className="section-sub mb-10">Enter the reference from your WhatsApp order confirmation to see the details saved in this browser. For updates, message the boutique with your reference.</p>
      <OrderTracker whatsapp={settings.contact.whatsapp} />
    </div>
  );
}
