import { WishlistGrid } from "@/components/wishlist-grid";
import { listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Wishlist", description: "Your saved OREZY ACCESSORIES pieces." };

export default function WishlistPage() {
  const products = listProducts();
  return (
    <div className="container-max py-12 sm:py-16 min-h-[60vh]">
      <span className="eyebrow">Saved Pieces</span>
      <h1 className="section-title mt-4 mb-10">Your <span className="gold-gradient">Wishlist.</span></h1>
      <WishlistGrid products={products} />
    </div>
  );
}
