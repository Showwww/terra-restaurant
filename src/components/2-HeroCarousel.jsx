import { useRef, useEffect } from "react";

const IMAGES = [
  "/images/hero.png",
  ...Array.from({ length: 13 }, (_, i) => `/images/carousel/carousel-${i + 1}.png`),
];

const AUTO_SCROLL_MS = 3500;

export default function HeroCarousel() {
  const trackRef = useRef(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const scrollOne = () => {
      const first = el.querySelector("[data-carousel-slide]");
      if (!first) return;
      const step = first.offsetWidth + 2; // slide + 2px gap
      const { scrollLeft, scrollWidth, clientWidth } = el;
      if (scrollLeft + clientWidth >= scrollWidth - 2) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    };

    const t = setInterval(scrollOne, AUTO_SCROLL_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero-carousel">
      <div ref={trackRef} className="hero-carousel__track">
        {IMAGES.map((src, i) => (
          <div key={i} data-carousel-slide className="hero-carousel__slide">
            <img src={src} alt="" loading={i < 4 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
    </section>
  );
}
