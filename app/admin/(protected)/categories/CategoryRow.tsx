"use client";

import { useActionState } from "react";
import { saveCategory } from "../../actions/categories";
import type { FormState } from "../../actions/settings";
import type { Category } from "@/lib/types";

const initial: FormState = {};
const inputCls =
  "w-full rounded-xl border border-white/15 bg-bg px-4 py-3 text-sm outline-none focus:border-gold";

export default function CategoryRow({ category }: { category?: Category }) {
  const [state, formAction, pending] = useActionState(saveCategory, initial);

  return (
    <form action={formAction} className="flex flex-wrap items-end gap-3">
      {category && <input type="hidden" name="id" value={category.id} />}
      <input
        name="name"
        defaultValue={category?.name}
        placeholder="Category name"
        required
        className={`${inputCls} w-48`}
      />
      <input
        name="sort_order"
        type="number"
        min={0}
        defaultValue={category?.sort_order ?? 0}
        className={`${inputCls} w-24`}
      />
      <label className="flex items-center gap-2 pb-3 text-sm">
        <input type="checkbox" name="active" defaultChecked={category ? category.active : true} /> Active
      </label>
      <button
        disabled={pending}
        className="rounded-full border border-gold px-5 py-3 text-xs font-bold tracking-widest text-gold transition hover:bg-gold hover:text-black disabled:opacity-50"
      >
        {pending ? "..." : category ? "SAVE" : "ADD"}
      </button>
      {state.error && <span className="pb-3 text-sm text-red">{state.error}</span>}
    </form>
  );
}
