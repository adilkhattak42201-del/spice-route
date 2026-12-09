"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin, parseInt0, bool } from "@/lib/admin-guard";
import type { FormState } from "./settings";

export async function saveCategory(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Category ka naam zaroori hai." };

  const row = {
    name,
    sort_order: parseInt0(formData.get("sort_order")),
    active: bool(formData.get("active")),
  };

  const { error } = id
    ? await supabase.from("categories").update(row).eq("id", id)
    : await supabase.from("categories").insert(row);

  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath("/admin/categories");
  return { ok: true };
}

export async function deleteCategory(formData: FormData): Promise<void> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) {
    // FK restrict: category is still used by menu items
    throw new Error(
      "Category delete nahi hui — pehle is category ke menu items hatayein ya move karein.",
    );
  }
  revalidatePath("/");
  revalidatePath("/admin/categories");
}
