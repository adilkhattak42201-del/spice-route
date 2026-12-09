"use client";

import { useActionState } from "react";
import { saveCoupon } from "../../actions/coupons";
import type { FormState } from "../../actions/settings";

const initial: FormState = {};
const inputCls =
  "w-full rounded-xl border border-white/15 bg-bg px-4 py-3 text-sm outline-none focus:border-gold";
const labelCls = "text-[10px] tracking-[0.25em] text-muted";

export default function CouponForm() {
  const [state, formAction, pending] = useActionState(saveCoupon, initial);

  return (
    <form action={formAction} className="space-y-4">
      <label className="block">
        <span className={labelCls}>CODE</span>
        <input name="code" required placeholder="EID20" className={`${inputCls} mt-2 uppercase`} />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className="block">
          <span className={labelCls}>TYPE</span>
          <select name="discount_type" className={`${inputCls} mt-2`}>
            <option value="percent">Percent (%)</option>
            <option value="fixed">Fixed (PKR)</option>
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>VALUE</span>
          <input name="value" type="number" min={1} required className={`${inputCls} mt-2`} />
        </label>
        <label className="block">
          <span className={labelCls}>MIN ORDER (PKR)</span>
          <input name="min_order" type="number" min={0} defaultValue={0} className={`${inputCls} mt-2`} />
        </label>
        <label className="block">
          <span className={labelCls}>EXPIRY (khaali = kabhi expire nahi)</span>
          <input name="expires_at" type="date" className={`${inputCls} mt-2`} />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="active" defaultChecked /> Active
      </label>

      {state.error && <p className="text-sm text-red">{state.error}</p>}
      {state.ok && <p className="text-sm text-gold">Coupon ban gaya ✓</p>}

      <button
        disabled={pending}
        className="rounded-full bg-gold px-8 py-3 text-xs font-bold tracking-[0.25em] text-black transition hover:bg-gold-soft disabled:opacity-50"
      >
        {pending ? "..." : "CREATE COUPON"}
      </button>
    </form>
  );
}
