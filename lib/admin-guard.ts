import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import type { SupabaseClient } from "@supabase/supabase-js";

// Every Server Action calls this: Server Functions are reachable via
// direct POST requests, so each one must re-verify the caller's role.
export async function requireAdmin(): Promise<SupabaseClient> {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (profile?.role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }
  return supabase;
}

export const parseInt0 = (v: FormDataEntryValue | null): number => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

export const bool = (v: FormDataEntryValue | null) => v === "on" || v === "true";
