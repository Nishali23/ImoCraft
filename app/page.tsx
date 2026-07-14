import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ResinArts from "@/components/ResinArts";
import ResinProducts from "@/components/ResinProducts";
import Classes from "@/components/Classes";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <ResinArts />
      <ResinProducts />
      <Classes />
      <Footer />
    </>
  );
}