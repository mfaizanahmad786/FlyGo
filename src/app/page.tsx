import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhatWeDo from "@/components/WhatWeDo";
import WhyWeDoIt from "@/components/WhyWeDoIt";
import PopularRoutes from "@/components/PopularRoutes";
import Partner from "@/components/Partner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatWeDo />
        <WhyWeDoIt />
        <PopularRoutes />
        <Partner />
      </main>
      <Footer />
    </>
  );
}
