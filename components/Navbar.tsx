export default function Navbar({ name, logoUrl }: { name: string; logoUrl: string | null }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt={name} className="h-9 w-auto" />
        ) : (
          <span className="text-xl font-semibold tracking-[0.3em] text-gold">{name.toUpperCase()}</span>
        )}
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
