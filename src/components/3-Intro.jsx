export default function Intro() {
  return (
    <section id="intro">
      <div className="intro">
        <div className="intro-left" style={{ position: "relative" }}>
          <div className="intro-number">01</div>
          <div className="section-label reveal">Наша філософія</div>
          <h2 className="reveal">
            Справжня <br />
            <em>домашня</em>
            <br />
            кухня
          </h2>
          <div className="divider reveal" />
        </div>
        <div className="intro-right reveal">
          <p>
            Затишна атмосфера поєднується з уважним та доброзичливим
            обслуговуванням, у нас{" "}
            <span className="atmosphere-highlight"> локальні продукти</span>{" "}
            стають мистецтвом. Ми співпрацюємо з фермерами, рибалками та
            виноробами, щоб кожен елемент на тарілці був бездоганним.
          </p>
          <p>
            Наш шеф <em>щодня обирає найкраще</em> з ринку та створює{" "}
            <em>меню</em>, яке відображає сезон і натхнення моменту.
          </p>
          <a href="#menu" className="btn">
            Переглянути меню
          </a>
        </div>
      </div>
    </section>
  );
}
