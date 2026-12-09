import { createClient } from "./supabase/server";
import type { Category, MenuItem, RestaurantSettings } from "./types";

export async function getSettings(): Promise<RestaurantSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("restaurant_settings")
    .select("*")
    .eq("id", 1)
    .single();

  if (error || !data) {
    // Fail closed: the site cannot render sanely without settings.
    throw new Error(`Failed to load restaurant settings: ${error?.message}`);
  }
  return data as RestaurantSettings;
}

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("active", true)
    .order("sort_order");

  if (error) throw new Error(`Failed to load categories: ${error.message}`);
  return (data ?? []) as Category[];
}

export async function getMenuItems(): Promise<MenuItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .order("sort_order");

  if (error) throw new Error(`Failed to load menu: ${error.message}`);
  return (data ?? []) as MenuItem[];
}
