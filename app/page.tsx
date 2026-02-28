import Hero from "@/components/Hero";
import About from "@/components/About";
import Divisions from "@/components/Divisions";
import Philosophy from "@/components/Philosophy";
import Products from "@/components/Products";
import Clients from "@/components/Clients";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Divisions />
      <Philosophy />
      <Products />
      <Clients />
      <Team />
      <Footer />
    </main>
  );
}
