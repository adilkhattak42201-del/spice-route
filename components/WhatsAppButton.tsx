import { whatsappLink } from "../lib/format";

export default function WhatsAppButton({ number }: { number: string }) {
  return (
    <a
      href={whatsappLink(number, "Assalam o Alaikum, mujhe order karna hai.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp par order karein"
      className="fixed bottom-6 right-6 z-50 rounded-full bg-gold px-6 py-4 text-xs font-bold tracking-widest text-black shadow-2xl shadow-gold/20 transition hover:scale-105 hover:bg-gold-soft"
    >
      WHATSAPP ORDER
    </a>
  );
}
