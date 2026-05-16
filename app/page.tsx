import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TickerBar from "@/components/TickerBar";
import About from "@/components/About";
import Programmes from "@/components/Programmes";
import Campus from "@/components/Campus";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import RevealInit from "@/components/RevealInit";

export default function Home() {
  return (
    <main>
      <RevealInit />
      <Navbar />
      <Hero />
      <TickerBar />
      <About />
      <Programmes />
      <Campus />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
