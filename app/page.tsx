import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Menu from "../components/Menu";
import Story from "../components/Story";
import Reviews from "../components/Reviews";
import Visit from "../components/Visit";
import WhatsAppButton from "../components/WhatsAppButton";
import { getCategories, getMenuItems, getSettings } from "../lib/data";
import type { Metadata } from "next";

// Menu/settings changes must appear on the public site immediately.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { name, tagline } = await getSettings();
  return { title: `${name} — ${tagline}`, description: tagline };
}

export default async function Home() {
  const [settings, categories, items] = await Promise.all([
    getSettings(),
    getCategories(),
    getMenuItems(),
  ]);

  return (
    <main>
      <Navbar name={settings.name} logoUrl={settings.logo_url} />
      <Hero settings={settings} items={items} categories={categories} />
      <Menu items={items} categories={categories} settings={settings} />
      <Story />
      <Reviews />
      <Visit settings={settings} />
      <WhatsAppButton number={settings.whatsapp} />
    </main>
  );
}
