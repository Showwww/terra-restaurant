export default function Atmosphere() {
  return (
    <section className="atmosphere" id="atmosphere">
      <div className="atmosphere-image">
        <img
          src="../../public/images/atmosphere/atmosphere.png"
          alt="Ресторан"
          loading="lazy"
        />
      </div>
      <div className="atmosphere-text">
        <div className="section-label">Простір</div>
        <h2>
          Тепло
          <br />
          <em>та затишок</em>
        </h2>
        <div className="divider" style={{ background: "var(--terracotta)" }} />
        <p>
          У нас простора тераса — це <span className="atmosphere-highlight">60 посадкових місць</span> у сереці прекрасного
          саду. Ми створили простір, де час уповільнюється, і ви можете
          насолодитися красою природи.
        </p>
        <p>
          Відкрита кухня дозволяє гостям спостерігати за процесом — бо у нас
          немає секретів.
        </p>
        <a href="#reserve" className="btn">
          Забронювати стіл
        </a>
      </div>
    </section>
  );
}
