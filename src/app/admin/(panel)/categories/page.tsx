import { CategoryManager } from "@/components/admin/category-manager";
import { listCategories } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Categories" };

export default function AdminCategories() {
  return (
    <>
      <div className="mb-9"><span className="eyebrow">Collections</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Categories <span className="gold-gradient">Manager.</span></h1></div>
      <CategoryManager initial={listCategories()} />
    </>
  );
}
