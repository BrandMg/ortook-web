import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ImagePlaceholder from "../components/ImagePlaceholder";
import BranchCard from "../components/BranchCard";
import "./Home.css";

// 1. Copia tus fotos a src/assets/hero/ (ej. banner-1.jpg, banner-2.jpg, banner-3.jpg)
// 2. Descomenta los imports de abajo y ajústalos a tus nombres de archivo reales:
import banner1 from "../assets/images/banner-1.jpg";
import banner2 from "../assets/images/banner-2.jpg";
import banner3 from "../assets/images/banner-3.jpg";

const SLIDES = [
  {
    tag: "[01] Ajuste anatómico",
    title: "Cada paso, calculado a tu medida",
    copy: "Plantilla ortopédica y horma personalizadas según el estudio de tu pisada.",
    image: banner1, // reemplaza por `banner1` una vez que importes la imagen
  },
  {
    tag: "[02] Diseña el tuyo",
    title: "Elige color, suela y detalle",
    copy: "Personaliza cada tenis en minutos y míralo en tiempo real antes de pedirlo.",
    image: banner2, // banner2
  },
  {
    tag: "[03] Hecho en taller propio",
    title: "Producción bajo pedido en Guadalajara",
    copy: "Cada par se arma y revisa a mano en nuestro taller antes de salir a tu puerta.",
    image: banner3, // banner3
  },
];

const BRANCHES = [
  {
    number: 1,
    name: "Sucursal Andares",
    address: "Blvd. Puerta de Hierro 4965, Zapopan, Jal.",
    hours: "Lun–sáb · 10:00–20:00",
  },
  {
    number: 2,
    name: "Sucursal Centro Sur",
    address: "Av. Inglaterra 3128, Guadalajara, Jal.",
    hours: "Lun–sáb · 10:00–19:00",
  },
];

export default function Home() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((v) => (v + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <section className="hero" aria-label="Destacados">
        <div className="hero__banner">
          <ImagePlaceholder
            src={SLIDES[active].image}
            alt={SLIDES[active].title}
            label={`Banner ${active + 1} de ${SLIDES.length}`}
            className="hero__image"
          />
        </div>

        <div className="container hero__below">
          <p className="spec-tag">{SLIDES[active].tag}</p>
          <h1 className="hero__title">{SLIDES[active].title}</h1>
          <p className="hero__copy">{SLIDES[active].copy}</p>
          <Link to="/personaliza" className="btn btn--primary">
            Personaliza tu par
          </Link>

          <div className="hero__dots" role="tablist" aria-label="Selecciona un banner">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.tag}
                role="tab"
                aria-selected={i === active}
                aria-label={`Ver banner ${i + 1}`}
                className={`hero__dot ${i === active ? "is-active" : ""}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>

        <span className="hero__scroll" aria-hidden="true">
          ↓
        </span>
      </section>

      <section className="showcase container">
        <div className="showcase__grid">
          <div className="showcase__feature">
            <ImagePlaceholder label="Aquí va una imagen" />
            <div className="showcase__feature-copy">
              <p className="spec-tag">[04] Colección actual</p>
              <h2>Modelos pensados para caminar sin pensar en tus pies</h2>
              <p>
                Soporte de arco, amortiguación de talón y horma ancha ajustable —
                de fábrica en cada modelo, personalizable en cada detalle.
              </p>
              <Link to="/productos" className="btn btn--ghost">
                Ver catálogo
              </Link>
            </div>
          </div>

          <div className="showcase__side">
            <div className="showcase__side-image">
              <ImagePlaceholder label="Aquí va una imagen" />
            </div>

            <div className="showcase__branches">
              <p className="spec-tag">Nuestras sucursales</p>
              {BRANCHES.map((branch) => (
                <BranchCard key={branch.number} {...branch} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
