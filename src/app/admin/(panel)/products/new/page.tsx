import { ProductForm } from "@/components/admin/product-form";
import { listCategories } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Add Product" };

export default function NewProductPage() {
  const categories = listCategories(false);
  return (
    <>
      <div className="mb-9"><span className="eyebrow">New Piece</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Add a <span className="gold-gradient">Product.</span></h1></div>
      <ProductForm categories={categories} />
    </>
  );
}
