"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin, parseInt0 } from "@/lib/admin-guard";

export type FormState = { error?: string; ok?: boolean };

export async function saveSettings(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireAdmin();

  const stats = [0, 1, 2].map((i) => ({
    value: String(formData.get(`stats_${i}_value`) ?? "").trim(),
    label: String(formData.get(`stats_${i}_label`) ?? "").trim(),
  }));

  const { error } = await supabase
    .from("restaurant_settings")
    .update({
      name: String(formData.get("name") ?? "").trim(),
      tagline: String(formData.get("tagline") ?? "").trim(),
      city: String(formData.get("city") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      whatsapp: String(formData.get("whatsapp") ?? "").replace(/\D/g, ""),
      email: String(formData.get("email") ?? "").trim(),
      address: String(formData.get("address") ?? "").trim(),
      hours: String(formData.get("hours") ?? "").trim(),
      delivery_charge: parseInt0(formData.get("delivery_charge")),
      free_delivery_above: parseInt0(formData.get("free_delivery_above")),
      currency: String(formData.get("currency") ?? "PKR").trim(),
      currency_symbol: String(formData.get("currency_symbol") ?? "Rs").trim(),
      hero_description: String(formData.get("hero_description") ?? "").trim(),
      stats,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { ok: true };
}

export async function saveLogo(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireAdmin();
  const file = formData.get("logo") as File | null;

  if (!file || file.size === 0) return { error: "Logo file chunein." };
  if (!file.type.startsWith("image/")) return { error: "Sirf image file chalegi." };
  if (file.size > 2 * 1024 * 1024) return { error: "Logo 2MB se chota hona chahiye." };

  const path = `logo/${crypto.randomUUID()}-${file.name}`;
  const { error: upErr } = await supabase.storage
    .from("menu-media")
    .upload(path, file, { contentType: file.type });
  if (upErr) return { error: `Upload fail: ${upErr.message}` };

  const { data } = supabase.storage.from("menu-media").getPublicUrl(path);

  const { error } = await supabase
    .from("restaurant_settings")
    .update({ logo_url: data.publicUrl, updated_at: new Date().toISOString() })
    .eq("id", 1);
  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { ok: true };
}

export async function removeLogo(): Promise<void> {
  const supabase = await requireAdmin();
  await supabase
    .from("restaurant_settings")
    .update({ logo_url: null, updated_at: new Date().toISOString() })
    .eq("id", 1);
  revalidatePath("/");
  revalidatePath("/admin/settings");
}
