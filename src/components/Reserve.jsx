import { useRef, useEffect, useState } from "react";

const RESERVE_PHOTO = "/images/hero.png";

export default function Reserve() {
  const formRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2, rootMargin: "0px 0px -80px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: відправка на бекенд
    alert("Дякуємо! Ми передзвонимо для підтвердження.");
  };

  return (
    <section id="reserve" className="reserve-section reserve-block">
      <div
        className="reserve-block__bg"
        style={{ backgroundImage: `url(${RESERVE_PHOTO})` }}
        aria-hidden
      />
      <span className="reserve-bg-text" aria-hidden>Reserve</span>
      <div className="reserve-block__inner">
        <span className="section-label">Резервація</span>
        <h2>Забронюйте <em>стіл</em></h2>
        <p>
          Звʼяжіться з нами — ми підберемо зручний час та місце.
        </p>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className={`reserve-form ${visible ? "reserve-form--visible" : ""}`}
        >
          <div className="reserve-form__row">
            <label className="reserve-form__label">
              <span>Імʼя</span>
              <input type="text" name="name" required placeholder="Ваше імʼя" />
            </label>
            <label className="reserve-form__label">
              <span>Телефон</span>
              <input type="tel" name="phone" required placeholder="+38 0XX XXX XX XX" />
            </label>
          </div>
          <div className="reserve-form__row reserve-form__row--3">
            <label className="reserve-form__label">
              <span>Дата</span>
              <input type="date" name="date" required />
            </label>
            <label className="reserve-form__label">
              <span>Час</span>
              <input type="time" name="time" required />
            </label>
            <label className="reserve-form__label">
              <span>Гостей</span>
              <input type="number" name="guests" min="1" max="20" defaultValue="2" />
            </label>
          </div>
          <label className="reserve-form__label reserve-form__label--full">
            <span>Побажання (не обовʼязково)</span>
            <textarea name="comment" rows={2} placeholder="Стіл біля вікна, день народження..." />
          </label>
          <button type="submit" className="btn-primary">
            <span>Надіслати заявку</span>
          </button>
        </form>
      </div>
    </section>
  );
}
