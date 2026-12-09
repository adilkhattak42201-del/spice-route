import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeSwitcher from "../components/ThemeSwitcher";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Runs before first paint so the saved theme is applied without a flash
// of the wrong colors (FOUC). Must stay in sync with ThemeSwitcher.tsx.
const themeInitScript = `
(function(){
  try {
    var m = localStorage.getItem("sr-mode") || "dark";
    var a = localStorage.getItem("sr-accent") || "gold";
    document.documentElement.dataset.mode = m;
    document.documentElement.dataset.accent = a;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-mode="dark"
      data-accent="gold"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <ThemeSwitcher />
      </body>
    </html>
  );
}
