// Pure formatting helpers — safe to import from client components.
// DB access lives in lib/data.ts, which is server-only.
export const money = (n: number, symbol = "Rs") =>
  `${symbol} ${n.toLocaleString("en-US")}`;

export const whatsappLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
