import { createClient } from "@/lib/supabase/server";
import { money } from "@/lib/format";
import { ORDER_STATUSES, type Order } from "@/lib/types";
import { updateOrderStatus } from "../../actions/orders";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-white/10 text-muted",
  confirmed: "bg-blue-500/15 text-blue-400",
  preparing: "bg-amber-500/15 text-amber-400",
  out_for_delivery: "bg-purple-500/15 text-purple-400",
  delivered: "bg-green-500/15 text-green-400",
  cancelled: "bg-red/15 text-red",
};

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Orders</h1>
      <p className="mt-2 text-sm text-muted">
        Status badalne se customer ko notification Phase 4 (n8n) mein jayega.
      </p>

      <div className="mt-10 space-y-4">
        {(orders ?? []).length === 0 && (
          <p className="text-sm text-muted">
            Abhi koi order nahi. Orders Phase 3 (checkout) ke baad yahan aayenge.
          </p>
        )}
        {(orders ?? []).map((o: Order) => (
          <div key={o.id} className="rounded-2xl border border-white/10 bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono font-bold text-gold">{o.code}</span>
                <span className={`ml-3 rounded-full px-3 py-1 text-[10px] font-bold tracking-widest ${STATUS_STYLES[o.status]}`}>
                  {o.status.replace(/_/g, " ").toUpperCase()}
                </span>
                <div className="mt-2 text-sm">
                  {o.customer_name} · {o.phone}
                </div>
                <div className="text-xs text-muted">{o.address}</div>
                {o.notes && <div className="mt-1 text-xs text-muted">Note: {o.notes}</div>}
              </div>
              <div className="text-right">
                <div className="font-display text-2xl font-bold">{money(o.total)}</div>
                <div className="text-xs text-muted">
                  {new Date(o.created_at).toLocaleString()} · {o.payment_method.toUpperCase()}
                </div>
              </div>
            </div>

            <form action={updateOrderStatus} className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4">
              <input type="hidden" name="id" value={o.id} />
              <select
                name="status"
                defaultValue={o.status}
                className="rounded-xl border border-white/15 bg-bg px-4 py-2 text-sm outline-none focus:border-gold"
              >
                {ORDER_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              <button className="rounded-full border border-gold px-5 py-2 text-xs font-bold tracking-widest text-gold transition hover:bg-gold hover:text-black">
                UPDATE STATUS
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
