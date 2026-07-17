import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <svg className="footer__wave" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 30 C 150 60 300 0 450 20 C 600 40 750 60 900 30 C 1050 0 1150 20 1200 30 L1200 60 L0 60 Z"
          style={{ fill: "var(--paper)" }}
        />
      </svg>

      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="header__logo-mark" aria-hidden="true">OK</span>
          <p className="footer__desc">
            Tenis ortopédicos diseñados a la medida de tu pisada, tu color y tu forma de caminar.
          </p>
        </div>

        <div className="footer__col">
          <p className="badge badge--mint">Navegación</p>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/productos">Nuestros productos</a></li>
            <li><a href="/personaliza">Personaliza</a></li>
            <li><a href="/blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <p className="badge badge--coral">Sucursales</p>
          <ul>
            <li>Andares</li>
            <li>Centro Sur</li>
          </ul>
        </div>

        <div className="footer__col">
          <p className="badge badge--grape">Contacto</p>
          <ul>
            <li>hola@ortook.mx</li>
            <li>+52 33 0000 0000</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom container">
        <span>© {new Date().getFullYear()} Ortook. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}
