import { useEffect, useRef } from "react";

const PARALLAX_IMG =
  "/images/" + encodeURIComponent("Знімок екрана 2026-02-22 о 10.08.49 пп.png");

export default function ParallaxQuote() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    if (!section || !photo) return;

    let rafId = 0;
    const tick = () => {
      const rect = section.getBoundingClientRect();
      const h = section.offsetHeight;
      const vh = window.innerHeight;
      const scrollRange = h - vh;
      const progress = scrollRange <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / scrollRange));
      const moveY = -progress * vh;
      photo.style.transform = `translateY(${moveY}px)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section ref={sectionRef} className="parallax-reveal-wrap">
      <div className="parallax-sticky">
        <div
          ref={photoRef}
          className="parallax-img"
          style={{ backgroundImage: `url(${PARALLAX_IMG})` }}
        />
        <div className="parallax-content">
          <p className="parallax-quote">
            <span className="parallax-quote-highlight">Masía Can Martí</span> -
            ідеальне місце, щоб відсвяткувати особливі моменти.
          </p>
          <div className="divider" style={{ background: "var(--terracotta)" }} />
          <p className="parallax-text">
            Наш простір ідеально підходить для сімейних святкувань та подій, таких
            як, хрещення, річниці дні народження та зустрічі на природині, де
            тепло, спокій та атмосфера мають вирішальне значення. Кухня та
            персонал зроблять ваше свято незабутнім.
          </p>
        </div>
      </div>
    </section>
  );
}
