const categories = [
  { name: "Burgers", icon: "🍔" },
  { name: "Pizza", icon: "🍕" },
  { name: "Biryani", icon: "🍚" },
  { name: "Pakistani", icon: "🥘" },
  { name: "Chinese", icon: "🥡" },
  { name: "BBQ", icon: "🍢" },
  { name: "Karahi", icon: "🍲" },
  { name: "Desserts", icon: "🍰" },
  { name: "Drinks", icon: "🥤" },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm tracking-[0.3em] text-gold">MENU</p>
      <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Categories</h2>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
        {categories.map((c) => (
          <button
            key={c.name}
            className="rounded-2xl border border-white/10 bg-surface p-6 text-center transition hover:border-gold"
          >
            <div className="text-3xl">{c.icon}</div>
            <div className="mt-3 text-sm text-muted">{c.name}</div>
          </button>
        ))}
      </div>
    </section>
  );
}