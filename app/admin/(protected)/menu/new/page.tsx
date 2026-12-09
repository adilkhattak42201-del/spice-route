import Link from "next/link";
import { getCategories } from "@/lib/data";
import MenuItemForm from "../MenuItemForm";

export default async function NewMenuItemPage() {
  const categories = await getCategories();
  return (
    <div>
      <Link href="/admin/menu" className="text-sm text-muted hover:text-gold">
        ← Menu
      </Link>
      <h1 className="mt-4 font-display text-4xl font-bold">Naya Menu Item</h1>
      <MenuItemForm categories={categories} />
    </div>
  );
}
