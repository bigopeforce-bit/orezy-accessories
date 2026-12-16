import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { getProductById, listCategories } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Product" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();
  return (
    <>
      <div className="mb-9"><span className="eyebrow">Inventory</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Edit <span className="gold-gradient">Product.</span></h1></div>
      <ProductForm product={product} categories={listCategories(false)} />
    </>
  );
}
