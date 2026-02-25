export default function Footer() {
  return (
    <footer>
      <p>© 2025 Masía Can Martí. Todos los derechos reservados.</p>
      <div className="footer-contact">
        <a href="tel:+34937523759" className="footer-phone">+34 937 523 759</a>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Masia+Can+Martí,+s/n,+08338+Premià+de+Dalt,+Barcelona"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-address"
        >
          Masia Can Martí, s/n, 08338 Premià de Dalt, Barcelona
        </a>
      </div>
      <div className="footer-socials">
        <a href="#">Instagram</a>
        <a href="#">Facebook</a>
      </div>
    </footer>
  );
}
