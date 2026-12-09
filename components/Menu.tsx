"use client";

import { useMemo, useRef, useState } from "react";
import { categories, menu, type Category, type MenuItem } from "../data/menu";
import { money, whatsappLink } from "../config/restaurant";

type Filter = "All" | "Featured" | Category;
const filters: Filter[] = ["All", "Featured", ...categories];

function DishCard({ item }: { item: MenuItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const off = item.discountPrice
    ? Math.round((1 - item.discountPrice / item.price) * 100)
    : 0;

  const play = () => {
    void videoRef.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <article
      onMouseEnter={play}
      onMouseLeave={stop}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition duration-500 hover:-translate-y-1 hover:border-gold/40"
    >
      <div className="relative h-60 overflow-hidden">
        {item.video ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            src={item.video}
            poster={item.image}
            muted
            loop
            playsInline
            preload="none"
          />
        ) : (
          <div
            className="absolute inset-0 transition duration-700 group-hover:scale-105"
            style={{
              backgroundColor: "#1c1c1c",
              backgroundImage: `linear-gradient(to top, #151515 0%, transparent 55%), url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface/70 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          {item.bestSeller && (
            <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-bold tracking-widest text-black">
              BEST SELLER
            </span>
          )}
          {off > 0 && (
            <span className="rounded-full bg-red px-3 py-1 text-[10px] font-bold tracking-widest text-white">
              {off}% OFF
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] tracking-[0.25em] text-gold">{item.category.toUpperCase()}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{item.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>

        <div className="mt-auto flex items-end justify-between pt-6">
          <div>
            {item.discountPrice ? (
              <>
                <span className="block text-xs text-muted line-through">{money(item.price)}</span>
                <span className="text-xl font-semibold text-gold">{money(item.discountPrice)}</span>
              </>
            ) : (
              <span className="text-xl font-semibold text-gold">{money(item.price)}</span>
            )}
          </div>
          <a
            href={whatsappLink(`Assalam o Alaikum, mujhe ${item.name} order karna hai.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gold px-4 py-2 text-[11px] font-semibold tracking-widest text-gold transition hover:bg-gold hover:text-black"
          >
            ORDER
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Menu() {
  const [active, setActive] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.filter((item) => {
      const matchesFilter =
        active === "All" ||
        (active === "Featured" ? item.featured === true : item.category === active);
      const matchesQuery = (item.name + " " + item.description).toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [active, query]);

  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-4 text-xs tracking-[0.35em] text-gold">
            <span className="font-mono">02</span>
            <span className="h-px w-14 bg-gold" />
            <span>THE MENU</span>
          </div>
          <h2 className="mt-6 font-display text-5xl font-bold md:text-7xl">
            Hamara <span className="italic text-gold">Menu</span>
          </h2>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Dish dhoondhein..."
          className="w-full rounded-full border border-white/15 bg-surface px-6 py-3 text-sm outline-none transition placeholder:text-muted focus:border-gold md:w-72"
        />
      </div>

      <div className="mt-12 flex gap-3 overflow-x-auto pb-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`shrink-0 rounded-full border px-5 py-2 text-xs tracking-widest transition ${
              active === f
                ? "border-gold bg-gold text-black"
                : "border-white/15 text-muted hover:border-gold hover:text-gold"
            }`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {items.length > 0 ? (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <DishCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-muted">Is search ya category mein koi dish nahi mili.</p>
      )}
    </section>
  );
}