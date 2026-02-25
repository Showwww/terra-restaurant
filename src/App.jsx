import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Navbar from "./components/0-Navbar";
import Hero from "./components/1-Hero";
import HeroCarousel from "./components/2-HeroCarousel";
import Intro from "./components/3-Intro";
import Atmosphere from "./components/4-Atmosphere";
import ParallaxQuote from "./components/5-ParallaxSale";
import Footer from "./components/Footer";
import Reserve from "./components/Reserve";
import CustomCursor from "./components/CustomCursor";

function App() {
  const scrollYRef = useRef(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      scrollYRef.current = lenis.scroll;
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onHashClick = (e) => {
      const href = e.currentTarget.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: 0 });
      }
    };
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((el) => el.addEventListener("click", onHashClick));

    return () => {
      cancelAnimationFrame(rafId);
      links.forEach((el) => el.removeEventListener("click", onHashClick));
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero scrollYRef={scrollYRef} />
      <HeroCarousel />
      <Intro />
      <Atmosphere />
      <ParallaxQuote />
      <Reserve />
      <Footer />
      <CustomCursor />
    </>
  );
}

export default App;
