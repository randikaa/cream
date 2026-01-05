import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import Chef from "@/components/Chef";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import Offers from "@/components/Offers";
import Location from "@/components/Location";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Hero />
      <About />
      <MenuSection />
      <Chef />
      <Gallery />
      <Offers />
      <Reservation />
      <Location />
    </main>
  );
}
