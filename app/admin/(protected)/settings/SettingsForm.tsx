"use client";

import { useActionState } from "react";
import { saveSettings, saveLogo, type FormState } from "../../actions/settings";
import { removeLogo } from "../../actions/settings";
import type { RestaurantSettings } from "@/lib/types";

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

export default function SettingsForm({ settings }: { settings: RestaurantSettings }) {
  const [state, formAction, pending] = useActionState(saveSettings, initial);
  const [logoState, logoAction, logoPending] = useActionState(saveLogo, initial);
  const stats = [0, 1, 2].map((i) => settings.stats[i] ?? { value: "", label: "" });

  return (
    <div className="mt-8 max-w-3xl space-y-10">
      {/* Logo */}
      <section className="rounded-2xl border border-white/10 bg-surface p-8">
        <h2 className="font-display text-xl font-semibold">Logo</h2>
        <div className="mt-4 flex items-center gap-6">
          {settings.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={settings.logo_url} alt="Logo" className="h-16 w-auto rounded-lg border border-white/10" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-white/20 text-xs text-muted">
              Nahi
            </div>
          )}
          <form action={logoAction} className="flex items-center gap-3">
            <input type="file" name="logo" accept="image/*" className="text-sm" />
            <button className="rounded-full border border-gold px-4 py-2 text-xs text-gold hover:bg-gold hover:text-black">
              {logoPending ? "UPLOADING..." : "UPLOAD"}
            </button>
          </form>
          {settings.logo_url && (
            <form action={removeLogo}>
              <button className="text-xs text-muted underline hover:text-red">Remove</button>
            </form>
          )}
        </div>
        {logoState.error && <p className="mt-2 text-sm text-red">{logoState.error}</p>}
      </section>

      <form action={formAction} className="space-y-8">
        <section className="rounded-2xl border border-white/10 bg-surface p-8">
          <h2 className="font-display text-xl font-semibold">Identity</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Field label="Name"><input name="name" defaultValue={settings.name} className={inputCls} /></Field>
            <Field label="City"><input name="city" defaultValue={settings.city} className={inputCls} /></Field>
            <div className="md:col-span-2">
              <Field label="Tagline"><input name="tagline" defaultValue={settings.tagline} className={inputCls} /></Field>
            </div>
            <div className="md:col-span-2">
              <Field label="Hero description">
                <textarea name="hero_description" defaultValue={settings.hero_description} rows={2} className={inputCls} />
              </Field>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-surface p-8">
          <h2 className="font-display text-xl font-semibold">Contact</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Field label="Phone"><input name="phone" defaultValue={settings.phone} className={inputCls} /></Field>
            <Field label="WhatsApp (sirf number, e.g. 923001234567)">
              <input name="whatsapp" defaultValue={settings.whatsapp} className={inputCls} />
            </Field>
            <Field label="Email"><input name="email" defaultValue={settings.email} className={inputCls} /></Field>
            <div className="md:col-span-2">
              <Field label="Address"><input name="address" defaultValue={settings.address} className={inputCls} /></Field>
            </div>
            <div className="md:col-span-2">
              <Field label="Hours"><input name="hours" defaultValue={settings.hours} className={inputCls} /></Field>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-surface p-8">
          <h2 className="font-display text-xl font-semibold">Delivery & Currency</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-4">
            <Field label="Delivery charge (PKR)">
              <input name="delivery_charge" type="number" min={0} defaultValue={settings.delivery_charge} className={inputCls} />
            </Field>
            <Field label="Free delivery above">
              <input name="free_delivery_above" type="number" min={0} defaultValue={settings.free_delivery_above} className={inputCls} />
            </Field>
            <Field label="Currency"><input name="currency" defaultValue={settings.currency} className={inputCls} /></Field>
            <Field label="Symbol"><input name="currency_symbol" defaultValue={settings.currency_symbol} className={inputCls} /></Field>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-surface p-8">
          <h2 className="font-display text-xl font-semibold">Hero Stats</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {stats.map((s, i) => (
              <div key={i} className="space-y-3 rounded-xl border border-white/10 p-4">
                <Field label={`Value ${i + 1}`}>
                  <input name={`stats_${i}_value`} defaultValue={s.value} className={inputCls} />
                </Field>
                <Field label={`Label ${i + 1}`}>
                  <input name={`stats_${i}_label`} defaultValue={s.label} className={inputCls} />
                </Field>
              </div>
            ))}
          </div>
        </section>

        {state.error && <p className="text-sm text-red">{state.error}</p>}
        {state.ok && <p className="text-sm text-gold">Save ho gaya ✓</p>}

        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-gold px-10 py-3 text-xs font-bold tracking-[0.25em] text-black transition hover:bg-gold-soft disabled:opacity-50"
        >
          {pending ? "SAVING..." : "SAVE SETTINGS"}
        </button>
      </form>
    </div>
  );
}
