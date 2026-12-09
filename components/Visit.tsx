import { money } from "../lib/format";
import type { RestaurantSettings } from "../lib/types";

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-white/10 pt-6">
      <dt className="text-[11px] tracking-[0.3em] text-gold">{label.toUpperCase()}</dt>
      <dd className="mt-2 text-lg">{value}</dd>
    </div>
  );
}

export default function Visit({ settings }: { settings: RestaurantSettings }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(settings.address)}&output=embed`;

  return (
    <>
      <section id="visit" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-4 text-xs tracking-[0.35em] text-gold">
              <span className="font-mono">05</span>
              <span className="h-px w-14 bg-gold" />
              <span>VISIT US</span>
            </div>
            <h2 className="mt-6 font-display text-5xl font-bold md:text-6xl">Humein milein</h2>

            <dl className="mt-12 space-y-6">
              <Info label="Address" value={settings.address} />
              <Info label="Hours" value={settings.hours} />
              <Info label="Phone" value={settings.phone} />
              <Info label="Email" value={settings.email} />
              <Info
                label="Delivery"
                value={`${money(settings.delivery_charge, settings.currency_symbol)} charge · ${money(settings.free_delivery_above, settings.currency_symbol)} se upar free`}
              />
            </dl>
          </div>

          <iframe
            title="Restaurant location"
            src={mapSrc}
            loading="lazy"
            className="map-filter h-[420px] w-full rounded-2xl border border-white/10"
          />
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-xs tracking-widest text-muted md:flex-row md:px-10">
          <span>{settings.name.toUpperCase()}</span>
          <span>{settings.tagline}</span>
        </div>
      </footer>
    </>
  );
}
