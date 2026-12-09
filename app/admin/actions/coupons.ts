"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin, parseInt0, bool } from "@/lib/admin-guard";
import type { FormState } from "./settings";

export async function saveCoupon(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const code = String(formData.get("code") ?? "").trim().toUpperCase();
  const discount_type = String(formData.get("discount_type") ?? "percent");
  const value = parseInt0(formData.get("value"));
  const expiresRaw = String(formData.get("expires_at") ?? "").trim();

  if (!code) return { error: "Coupon code zaroori hai." };
  if (value <= 0) return { error: "Discount value 0 se zyada honi chahiye." };
  if (discount_type === "percent" && value > 100)
    return { error: "Percent discount 100 se zyada nahi ho sakta." };

  const row = {
    code,
    discount_type: discount_type === "fixed" ? "fixed" : "percent",
    value,
    min_order: parseInt0(formData.get("min_order")),
    expires_at: expiresRaw ? new Date(expiresRaw).toISOString() : null,
    active: bool(formData.get("active")),
  };

  const { error } = id
    ? await supabase.from("coupons").update(row).eq("id", id)
    : await supabase.from("coupons").insert(row);

  if (error) return { error: error.message };

  revalidatePath("/admin/coupons");
  return { ok: true };
}

export async function deleteCoupon(formData: FormData): Promise<void> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) await supabase.from("coupons").delete().eq("id", id);
  revalidatePath("/admin/coupons");
}

export async function toggleCoupon(formData: FormData): Promise<void> {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const next = formData.get("next") === "true";
  if (id) await supabase.from("coupons").update({ active: next }).eq("id", id);
  revalidatePath("/admin/coupons");
}
