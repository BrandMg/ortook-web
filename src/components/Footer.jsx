import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="header__logo-mark" aria-hidden="true">OK</span>
          <p className="footer__desc">
            Tenis ortopédicos diseñados a la medida de tu pisada, tu color y tu forma de caminar.
          </p>
        </div>

        <div className="footer__col">
          <p className="spec-tag">Navegación</p>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/productos">Nuestros productos</a></li>
            <li><a href="/personaliza">Personaliza</a></li>
            <li><a href="/blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <p className="spec-tag">Sucursales</p>
          <ul>
            <li>Andares</li>
            <li>Centro Sur</li>
          </ul>
        </div>

        <div className="footer__col">
          <p className="spec-tag">Contacto</p>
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
