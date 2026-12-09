"use client";

import { useActionState } from "react";
import { saveMenuItem } from "../../actions/menu";
import type { FormState } from "../../actions/settings";
import type { Category, MenuItem } from "@/lib/types";

const initial: FormState = {};

const inputCls =
  "w-full rounded-xl border border-white/15 bg-bg px-4 py-3 text-sm outline-none focus:border-gold";
const labelCls = "text-[10px] tracking-[0.25em] text-muted";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={labelCls}>{label.toUpperCase()}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

export default function MenuItemForm({
  categories,
  item,
}: {
  categories: Category[];
  item?: MenuItem;
}) {
  const [state, formAction, pending] = useActionState(saveMenuItem, initial);

  return (
    <form action={formAction} className="mt-8 max-w-3xl space-y-8">
      {item && <input type="hidden" name="id" value={item.id} />}
      <input type="hidden" name="image_url" value={item?.image ?? ""} />
      <input type="hidden" name="video_url" value={item?.video ?? ""} />

      <section className="rounded-2xl border border-white/10 bg-surface p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Name">
            <input name="name" defaultValue={item?.name} required className={inputCls} />
          </Field>
          <Field label="Category">
            <select name="category_id" defaultValue={item?.category_id} className={inputCls}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </Field>
          <div className="md:col-span-2">
            <Field label="Description">
              <textarea name="description" defaultValue={item?.description} rows={2} className={inputCls} />
            </Field>
          </div>
          <Field label="Price (PKR)">
            <input name="price" type="number" min={0} defaultValue={item?.price} required className={inputCls} />
          </Field>
          <Field label="Discount price (khaali = koi discount nahi)">
            <input name="discount_price" type="number" min={0} defaultValue={item?.discount_price ?? ""} className={inputCls} />
          </Field>
          <Field label="Sort order">
            <input name="sort_order" type="number" min={0} defaultValue={item?.sort_order ?? 0} className={inputCls} />
          </Field>
          <div className="flex items-end gap-6 pb-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="available" defaultChecked={item ? item.available : true} /> Available
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="featured" defaultChecked={item?.featured ?? false} /> Featured
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="best_seller" defaultChecked={item?.best_seller ?? false} /> Best seller
            </label>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-surface p-8">
        <h2 className="font-display text-xl font-semibold">Photo & Video</h2>
        <p className="mt-2 text-xs text-muted">
          Naya file upload karne par purani URL replace ho jayegi. Image: JPG/PNG/WebP. Video: MP4.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <Field label="Photo upload">
              <input type="file" name="image_file" accept="image/*" className="text-sm" />
            </Field>
            {item?.image && (
              <p className="mt-2 truncate text-xs text-muted">Current: {item.image}</p>
            )}
          </div>
          <div>
            <Field label="Video upload (hover preview)">
              <input type="file" name="video_file" accept="video/*" className="text-sm" />
            </Field>
            {item?.video && (
              <p className="mt-2 truncate text-xs text-muted">Current: {item.video}</p>
            )}
          </div>
        </div>
      </section>

      {state.error && <p className="text-sm text-red">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-gold px-10 py-3 text-xs font-bold tracking-[0.25em] text-black transition hover:bg-gold-soft disabled:opacity-50"
      >
        {pending ? "SAVING..." : item ? "SAVE CHANGES" : "CREATE ITEM"}
      </button>
    </form>
  );
}
