import { createClient } from "@/lib/supabase/server";
import { money } from "@/lib/format";
import { deleteCoupon, toggleCoupon } from "../../actions/coupons";
import CouponForm from "./CouponForm";

export default async function AdminCouponsPage() {
  const supabase = await createClient();
  const { data: coupons } = await supabase
    .from("coupons")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Coupons</h1>
      <p className="mt-2 text-sm text-muted">
        Percent (% off) ya fixed (PKR off) discount. Expiry ke baad coupon khud reject hoga.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-2xl border border-gold/30 bg-surface p-6">
          <h2 className="mb-4 text-xs tracking-[0.25em] text-gold">NAYA COUPON</h2>
          <CouponForm />
        </div>

        <div className="space-y-4">
          {(coupons ?? []).length === 0 && (
            <p className="text-sm text-muted">Abhi koi coupon nahi.</p>
          )}
          {(coupons ?? []).map((c) => (
            <div key={c.id} className="rounded-2xl border border-white/10 bg-surface p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-lg font-bold text-gold">{c.code}</span>
                  <span className="ml-3 text-sm">
                    {c.discount_type === "percent" ? `${c.value}% off` : `${money(c.value)} off`}
                  </span>
                  <div className="mt-1 text-xs text-muted">
                    Min order: {money(c.min_order)} ·{" "}
                    {c.expires_at ? `Expiry: ${new Date(c.expires_at).toLocaleDateString()}` : "No expiry"}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <form action={toggleCoupon}>
                    <input type="hidden" name="id" value={c.id} />
                    <input type="hidden" name="next" value={(!c.active).toString()} />
                    <button
                      className={`rounded-full px-4 py-2 text-[10px] font-bold tracking-widest transition ${
                        c.active
                          ? "bg-gold/15 text-gold hover:bg-gold/25"
                          : "bg-white/10 text-muted hover:bg-white/20"
                      }`}
                    >
                      {c.active ? "ON" : "OFF"}
                    </button>
                  </form>
                  <form action={deleteCoupon}>
                    <input type="hidden" name="id" value={c.id} />
                    <button className="text-sm text-muted underline hover:text-red">Delete</button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
