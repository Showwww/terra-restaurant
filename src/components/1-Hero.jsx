import { useEffect, useRef } from "react";

const HERO_IMAGE = "/images/hero.png";

export default function Hero({ scrollYRef }) {
  const photoRef = useRef(null);

  useEffect(() => {
    if (!scrollYRef) return;
    let rafId = 0;
    const loop = () => {
      const y = scrollYRef.current;
      const vh = window.innerHeight;
      const move = Math.min(y, vh);
      if (photoRef.current) {
        photoRef.current.style.transform = `translateY(${-move}px)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [scrollYRef]);

  return (
    <section className="hero-reveal-wrap">
      <div className="hero-sticky">
        {/* Шар 1: текст — зʼявляється, коли фото їде вгору */}
        <div className="hero-sticky__text">
          <span className="parallax-header__eyebrow">
            Традиційна · сімейна · кухня{" "}
          </span>
          <h1 className="parallax-header__title">
            Masía{" "}
            <span className="parallax-header__title-sep" aria-hidden>
              ·
            </span>{" "}
            <span className="parallax-header__title-accent">Can Martí</span>
          </h1>
          <p className="parallax-header__subtitle">Земля — смак — традиції</p>
          <a href="#reserve" className="parallax-header__cta">
            Забронювати стіл
          </a>
        </div>

        {/* Шар 2: фото — їде вгору при скролі */}
        <div ref={photoRef} className="hero-sticky__photo">
          <img src={HERO_IMAGE} alt="" loading="eager" />
          <div className="hero-sticky__photo-overlay" />
        </div>

        {/* Scroll hint поверх фото */}
        <div className="hero-sticky__scroll-hint">
          <span className="hero-sticky__scroll-line" />
          <span className="hero-sticky__scroll-label">Scroll</span>
        </div>
      </div>
    </section>
  );
}
