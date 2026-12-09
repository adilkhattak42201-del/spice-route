import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Menu from "../components/Menu";
import Story from "../components/Story";
import Reviews from "../components/Reviews";
import Visit from "../components/Visit";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Menu />
      <Story />
      <Reviews />
      <Visit />
      <WhatsAppButton />
    </main>
  );
}