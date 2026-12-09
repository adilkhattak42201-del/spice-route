const reviews = [
  {
    name: "Ahmed K.",
    area: "Gulshan, Karachi",
    text: "Biryani ka zaiqa bilkul ghar jaisa hai. Delivery bhi jaldi thi.",
    stars: 5,
  },
  {
    name: "Sara M.",
    area: "DHA, Karachi",
    text: "Zinger Burger mein wo crunch hai jo kahin aur nahi mila.",
    stars: 5,
  },
  {
    name: "Usman R.",
    area: "Clifton, Karachi",
    text: "Karahi bohat achi hai. Family ke saath har hafte order karte hain.",
    stars: 4,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <div className="flex items-center gap-4 text-xs tracking-[0.35em] text-gold">
        <span className="font-mono">04</span>
        <span className="h-px w-14 bg-gold" />
        <span>REVIEWS</span>
      </div>
      <h2 className="mt-6 font-display text-5xl font-bold md:text-6xl">
        Mehmaan <span className="italic text-gold">kya kehte hain</span>
      </h2>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.name} className="flex flex-col rounded-2xl border border-white/10 bg-surface p-8">
            <div className="text-sm tracking-[0.2em] text-gold">
              {"★".repeat(r.stars)}
              {"☆".repeat(5 - r.stars)}
            </div>
            <blockquote className="mt-6 flex-1 font-display text-2xl italic leading-snug">
              &ldquo;{r.text}&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-t border-white/10 pt-6">
              <div className="font-semibold">{r.name}</div>
              <div className="mt-1 text-sm text-muted">{r.area}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}