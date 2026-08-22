import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Why from "@/components/Why";
import Gallery from "@/components/Gallery";
import Promo from "@/components/Promo";
import Reviews from "@/components/Reviews";
import Social from "@/components/Social";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Menu />
        <Why />
        <Gallery />
        <Promo />
        <Reviews />
        <Social />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}