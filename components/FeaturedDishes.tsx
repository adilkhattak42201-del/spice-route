const dishes = [
  { name: "Chicken Biryani", category: "Biryani", price: 450, discountPrice: 399, tag: "Best Seller" },
  { name: "Zinger Burger", category: "Burgers", price: 520, discountPrice: null, tag: "Popular" },
  { name: "Chicken Karahi", category: "Karahi", price: 1200, discountPrice: 1050, tag: "Chef's Pick" },
];

export default function FeaturedDishes() {
  return (
    <section id="menu" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm tracking-[0.3em] text-gold">KHAAS PAKWAN</p>
      <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Featured Dishes</h2>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {dishes.map((dish) => (
          <article key={dish.name} className="rounded-2xl border border-white/10 bg-surface p-6">
            <span className="text-xs uppercase tracking-widest text-gold">{dish.tag}</span>
            <h3 className="mt-3 text-2xl font-semibold">{dish.name}</h3>
            <p className="mt-1 text-sm text-muted">{dish.category}</p>
            <div className="mt-6 flex items-center gap-3">
              {dish.discountPrice ? (
                <>
                  <span className="text-muted line-through">Rs {dish.price}</span>
                  <span className="text-xl font-semibold text-gold">Rs {dish.discountPrice}</span>
                </>
              ) : (
                <span className="text-xl font-semibold text-gold">Rs {dish.price}</span>
              )}
            </div>
            <button className="mt-6 w-full rounded-full border border-gold py-2 text-sm text-gold">
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}