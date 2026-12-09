import { createClient } from "@/lib/supabase/server";
import { deleteCategory } from "../../actions/categories";
import CategoryRow from "./CategoryRow";

export default async function AdminCategoriesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order");

  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Categories</h1>
      <p className="mt-2 text-sm text-muted">
        Category delete karne se pehle uske menu items move karein — warna delete fail hoga.
      </p>

      <div className="mt-10 max-w-3xl space-y-6">
        <div className="rounded-2xl border border-gold/30 bg-surface p-6">
          <h2 className="mb-4 text-xs tracking-[0.25em] text-gold">NAYI CATEGORY</h2>
          <CategoryRow />
        </div>

        {(categories ?? []).map((c) => (
          <div key={c.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-surface p-6">
            <div className="flex-1">
              <CategoryRow category={c} />
            </div>
            <form action={deleteCategory}>
              <input type="hidden" name="id" value={c.id} />
              <button className="pb-3 text-sm text-muted underline hover:text-red">Delete</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
