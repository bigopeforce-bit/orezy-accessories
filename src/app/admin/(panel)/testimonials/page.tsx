import { TestimonialManager } from "@/components/admin/testimonial-manager";
import { listTestimonials } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Testimonials" };

export default function AdminTestimonials() {
  return (
    <>
      <div className="mb-9"><span className="eyebrow">Kind Words</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Testimonials <span className="gold-gradient">Manager.</span></h1></div>
      <TestimonialManager initial={listTestimonials(true)} />
    </>
  );
}
