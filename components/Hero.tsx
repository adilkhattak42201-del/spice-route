"use client";

import { useState } from "react";
import { money, whatsappLink } from "../lib/format";
import type { Category, MenuItem, RestaurantSettings } from "../lib/types";

type HeroSlide = {
  id: string;
  name: string;
  category: string;
  price: number | null;
  image: string;
  video: string;
};

export default function Hero({
  settings,
  items,
  categories,
}: {
  settings: RestaurantSettings;
  items: MenuItem[];
  categories: Category[];
}) {
  const [index, setIndex] = useState(0);
  const [failures, setFailures] = useState(0);
  const categoryName = new Map(categories.map((c) => [c.id, c.name]));

  // Pehle bari spread, phir har dish ka video ek ek karke
  const heroReel: HeroSlide[] = [
    { id: "spread", name: "Bari Food Spread", category: "Feast", price: null, image: "/images/hero.jpg", video: "/images/hero-spread.mp4" },
    ...items
      .filter((m) => m.video)
      .map((m) => ({
        id: m.id,
        name: m.name,
        category: categoryName.get(m.category_id) ?? "",
        price: m.discount_price ?? m.price,
        image: m.image,
        video: m.video as string,
      })),
  ];

  const slide = heroReel[Math.min(index, heroReel.length - 1)];
  const next = () => setIndex((i) => (i + 1) % heroReel.length);

  // Agar video file na mile to agli slide par chala jaye (infinite loop se bachne ke liye guard)
  const onError = () => {
    if (failures < heroReel.length) {
      setFailures((f) => f + 1);
      next();
    }
  };

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-bg">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-1/2 h-[720px] w-[720px] -translate-y-1/2 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute bottom-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-red/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-24 pt-40 md:grid-cols-2 md:px-10">
        <div>
          <div className="animate-fade-up flex items-center gap-4 text-xs tracking-[0.35em] text-gold">
            <span className="font-mono">01</span>
            <span className="h-px w-14 bg-gold" />
            <span>MULTI-CUISINE RESTAURANT · {settings.city.toUpperCase()}</span>
          </div>

          <h1 className="animate-fade-up delay-1 mt-8 font-display text-[4.2rem] font-bold leading-[0.92] md:text-[7.5rem]">
            {settings.tagline}
          </h1>

          <p className="animate-fade-up delay-2 mt-8 max-w-xl text-lg leading-relaxed text-muted">
            {settings.hero_description}
          </p>

          <div className="animate-fade-up delay-2 mt-10 flex flex-wrap gap-4">
            <a href="#menu" className="rounded-full bg-gold px-9 py-4 text-xs font-bold tracking-[0.25em] text-black transition hover:bg-gold-soft">
              MENU DEKHEIN
            </a>
            <a
              href={whatsappLink(settings.whatsapp, "Assalam o Alaikum, mujhe order karna hai.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-9 py-4 text-xs tracking-[0.25em] transition hover:border-gold hover:text-gold"
            >
              WHATSAPP PAR ORDER
            </a>
          </div>

          <div className="animate-fade-up delay-3 mt-16 grid max-w-md grid-cols-3 border-t border-white/10 pt-8">
            {settings.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-gold md:text-4xl">{stat.value}</div>
                <div className="mt-2 text-[10px] tracking-[0.3em] text-muted">{stat.label.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center [perspective:1200px]">
          <div className="absolute h-[85%] w-[85%] rounded-[2.5rem] bg-gold/10 blur-2xl" />
          <div className="animate-fade-up delay-2 relative w-full max-w-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_120px_-20px_rgba(212,162,76,0.35)]">
              <video
                key={slide.id}
                className="absolute inset-0 h-full w-full object-cover"
                src={slide.video}
                poster={slide.image}
                autoPlay
                muted
                playsInline
                onEnded={next}
                onError={onError}
                onLoadedData={() => setFailures(0)}
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg/80 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 rounded-2xl border border-gold/30 bg-surface/90 px-6 py-4 shadow-2xl backdrop-blur">
              <div className="text-[10px] tracking-[0.3em] text-gold">
                {slide.category.toUpperCase()}
                {slide.price !== null && <span className="ml-2 text-muted">{money(slide.price, settings.currency_symbol)}</span>}
              </div>
              <div className="mt-1 font-display text-xl font-semibold">{slide.name}</div>
            </div>

            <div className="absolute -top-6 right-0 flex gap-2">
              {heroReel.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(i)}
                  aria-label={s.name}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-gold" : "w-3 bg-white/25 hover:bg-white/50"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <a href="#menu" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.4em] text-muted transition hover:text-gold">
        SCROLL
      </a>
    </section>
  );
}
