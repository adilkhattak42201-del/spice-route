export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-xl font-semibold tracking-[0.3em] text-gold">SPICE ROUTE</span>
        <ul className="hidden gap-8 text-sm text-muted md:flex">
          <li>Menu</li>
          <li>About</li>
          <li>Reviews</li>
          <li>Contact</li>
        </ul>
        <button className="rounded-full border border-gold px-5 py-2 text-sm text-gold">Cart (0)</button>
      </nav>
    </header>
  );
}