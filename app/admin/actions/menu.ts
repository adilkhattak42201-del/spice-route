"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, bool, parseInt0 } from "@/lib/admin-guard";
import type { FormState } from "./settings";

async function uploadMedia(
  supabase: Awaited<ReturnType<typeof requireAdmin>>,
  file: File,
  folder: string,
): Promise<{ url?: string; error?: string }> {
  const okType =
    file.type.startsWith("image/") || file.type.startsWith("video/");
  if (!okType) return { error: "Sirf image ya video file chalegi." };
  if (file.size > 100 * 1024 * 1024) return { error: "File 100MB se choti honi chahiye." };

  const path = `${folder}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_")}`;
  const { error } = await supabase.storage
    .from("menu-media")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { error: `Upload fail: ${error.message}` };

  const { data } = supabase.storage.from("menu-media").getPublicUrl(path);
  return { url: data.publicUrl };
}

export async function saveMenuItem(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const price = parseInt0(formData.get("price"));
  const discountRaw = String(formData.get("discount_price") ?? "").trim();
  const discount_price = discountRaw === "" ? null : parseInt0(formData.get("discount_price"));
  const category_id = String(formData.get("category_id") ?? "");

  if (!name) return { error: "Item ka naam zaroori hai." };
  if (!category_id) return { error: "Category chunein." };
  if (discount_price !== null && discount_price >= price)
    return { error: "Discount price, asli price se kam honi chahiye." };

  // Media: keep existing URL unless a new file is uploaded
  let image = String(formData.get("image_url") ?? "");
  let video = String(formData.get("video_url") ?? "");

  const imageFile = formData.get("image_file") as File | null;
  if (imageFile && imageFile.size > 0) {
    const res = await uploadMedia(supabase, imageFile, "images");
    if (res.error) return { error: res.error };
    image = res.url!;
  }

  const videoFile = formData.get("video_file") as File | null;
  if (videoFile && videoFile.size > 0) {
    const res = await uploadMedia(supabase, videoFile, "videos");
    if (res.error) return { error: res.error };
    video = res.url!;
  }

  const row = {
    category_id,
    name,
    description: String(formData.get("description") ?? "").trim(),
    price,
    discount_price,
    image,
    video: video || null,
    featured: bool(formData.get("featured")),
    best_seller: bool(formData.get("best_seller")),
    available: bool(formData.get("available")),
    sort_order: parseInt0(formData.get("sort_order")),
  };

  const { error } = id
    ? await supabase.from("menu_items").update(row).eq("id", id)
    : await supabase.from("menu_items").insert(row);

  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath("/admin/menu");
  redirect("/admin/menu");
}

export async function deleteMenuItem(formData: FormData): Promise<void> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) await supabase.from("menu_items").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin/menu");
}

export async function toggleAvailable(formData: FormData): Promise<void> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const next = formData.get("next") === "true";
  if (id) await supabase.from("menu_items").update({ available: next }).eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin/menu");
}
