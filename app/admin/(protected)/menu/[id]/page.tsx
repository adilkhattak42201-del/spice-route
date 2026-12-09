import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import MenuItemForm from "../MenuItemForm";

export default async function EditMenuItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: item }, { data: categories }] = await Promise.all([
    supabase.from("menu_items").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").eq("active", true).order("sort_order"),
  ]);

  if (!item) notFound();

  return (
    <div>
      <Link href="/admin/menu" className="text-sm text-muted hover:text-gold">
        ← Menu
      </Link>
      <h1 className="mt-4 font-display text-4xl font-bold">Edit: {item.name}</h1>
      <MenuItemForm categories={categories ?? []} item={item} />
    </div>
  );
}
