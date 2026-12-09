import Link from "next/link";
import { getMenuItems, getCategories } from "@/lib/data";
import { money } from "@/lib/format";
import { deleteMenuItem, toggleAvailable } from "../../actions/menu";

export default async function AdminMenuPage() {
  const [items, categories] = await Promise.all([getMenuItems(), getCategories()]);
  const catName = new Map(categories.map((c) => [c.id, c.name]));
  const sym = "Rs"; // currency symbol comes from settings on the public site

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold">Menu Items</h1>
          <p className="mt-2 text-sm text-muted">{items.length} items</p>
        </div>
        <Link
          href="/admin/menu/new"
          className="rounded-full bg-gold px-6 py-3 text-xs font-bold tracking-[0.25em] text-black transition hover:bg-gold-soft"
        >
          + NEW ITEM
        </Link>
      </div>

      <div className="mt-10 space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-5 rounded-2xl border border-white/10 bg-surface p-4"
          >
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt={item.name} className="h-16 w-16 rounded-xl object-cover" />
            ) : (
              <div className="h-16 w-16 rounded-xl border border-dashed border-white/20" />
            )}
            <div className="min-w-0 flex-1">
              <div className="font-semibold">
                {item.name}
                {item.featured && <span className="ml-2 text-[10px] tracking-widest text-gold">FEATURED</span>}
                {item.best_seller && <span className="ml-2 text-[10px] tracking-widest text-gold">BEST SELLER</span>}
              </div>
              <div className="mt-1 text-sm text-muted">
                {catName.get(item.category_id)} · {money(item.price, sym)}
                {item.discount_price && (
                  <span className="ml-2 text-gold">→ {money(item.discount_price, sym)}</span>
                )}
              </div>
            </div>

            <form action={toggleAvailable}>
              <input type="hidden" name="id" value={item.id} />
              <input type="hidden" name="next" value={(!item.available).toString()} />
              <button
                className={`rounded-full px-4 py-2 text-[10px] font-bold tracking-widest transition ${
                  item.available
                    ? "bg-gold/15 text-gold hover:bg-gold/25"
                    : "bg-white/10 text-muted hover:bg-white/20"
                }`}
              >
                {item.available ? "AVAILABLE" : "HIDDEN"}
              </button>
            </form>

            <Link href={`/admin/menu/${item.id}`} className="text-sm text-gold underline">
              Edit
            </Link>

            <form action={deleteMenuItem}>
              <input type="hidden" name="id" value={item.id} />
              <button className="text-sm text-muted underline hover:text-red">Delete</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
