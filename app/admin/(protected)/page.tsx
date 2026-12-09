import { createClient } from "@/lib/supabase/server";
import { money } from "@/lib/format";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [{ count: todayOrders }, { data: todayOrdersData }, { data: topItems }] =
    await Promise.all([
      supabase.from("orders").select("*", { count: "exact", head: true })
        .gte("created_at", startOfDay.toISOString())
        .neq("status", "cancelled"),
      supabase.from("orders").select("total").neq("status", "cancelled")
        .gte("created_at", startOfDay.toISOString()),
      supabase.from("order_items").select("name, quantity, unit_price"),
    ]);

  const revenue = (todayOrdersData ?? []).reduce((sum, o) => sum + o.total, 0);

  // Top 5 items by quantity sold (all-time)
  const counts = new Map<string, { name: string; qty: number; revenue: number }>();
  for (const it of topItems ?? []) {
    const cur = counts.get(it.name) ?? { name: it.name, qty: 0, revenue: 0 };
    cur.qty += it.quantity;
    cur.revenue += it.quantity * it.unit_price;
    counts.set(it.name, cur);
  }
  const top = [...counts.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);

  const settingsRes = await supabase.from("restaurant_settings").select("currency_symbol").eq("id", 1).single();
  const sym = settingsRes.data?.currency_symbol ?? "Rs";

  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Dashboard</h1>
      <p className="mt-2 text-sm text-muted">Aaj ka haal — checkout Phase 3 mein live hoga.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-surface p-8">
          <div className="text-[10px] tracking-[0.3em] text-muted">TODAY&apos;S ORDERS</div>
          <div className="mt-3 font-display text-5xl font-bold text-gold">{todayOrders ?? 0}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-surface p-8">
          <div className="text-[10px] tracking-[0.3em] text-muted">TODAY&apos;S REVENUE</div>
          <div className="mt-3 font-display text-5xl font-bold text-gold">{money(revenue, sym)}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-surface p-8">
          <div className="text-[10px] tracking-[0.3em] text-muted">TOP ITEMS (ALL TIME)</div>
          <ul className="mt-3 space-y-2 text-sm">
            {top.length === 0 && <li className="text-muted">Abhi tak koi order nahi.</li>}
            {top.map((t, i) => (
              <li key={t.name} className="flex justify-between gap-4">
                <span>{i + 1}. {t.name}</span>
                <span className="text-muted">×{t.qty}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
