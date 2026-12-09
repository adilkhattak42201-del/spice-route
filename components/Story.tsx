const pillars = [
  {
    no: "01",
    title: "Masalon ka sahi tawazun",
    text: "Har dish mein masalon ko sahi matra mein milaya jata hai, taake zaiqa tez bhi ho aur sanjeeda bhi.",
  },
  {
    no: "02",
    title: "Taaza ingredients",
    text: "Gosht, sabzi aur dhaniya roz subah taaza mangwaye jaate hain. Kuch bhi bekaar nahi jata.",
  },
  {
    no: "03",
    title: "Dum aur dheemi aanch",
    text: "Biryani aur karahi ko dheemi aanch par pakaya jata hai, jaise ghar ki daawat ho.",
  },
];

export default function Story() {
  return (
    <section id="story" className="border-y border-white/10 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-20 px-6 py-32 md:grid-cols-2 md:px-10">
        <div>
          <div className="flex items-center gap-4 text-xs tracking-[0.35em] text-gold">
            <span className="font-mono">03</span>
            <span className="h-px w-14 bg-gold" />
            <span>OUR STORY</span>
          </div>
          <h2 className="mt-6 font-display text-5xl font-bold leading-tight md:text-6xl">
            Ek plate mein <span className="italic text-gold">poora Pakistan.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Spice Route ka maqsad simple hai: Karachi ke logon ko unki pasandida cuisines, ek hi jagah par, asli zaiqe ke saath.
          </p>
        </div>

        <div className="flex flex-col">
          {pillars.map((p) => (
            <div key={p.no} className="grid grid-cols-[4rem_1fr] gap-6 border-t border-white/10 py-8 last:border-b">
              <span className="font-mono text-sm text-gold">{p.no}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}