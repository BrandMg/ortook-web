import { useState } from "react";
import ShoePreview from "../components/ShoePreview";
import OptionGroup from "../components/OptionGroup";
import FloatingShapes from "../components/FloatingShapes";
import "./Personalizacion.css";

const PRIMARY_OPTIONS = [
  { id: "coral", name: "Coral", color: "#ff6f61" },
  { id: "sky", name: "Cielo", color: "#4fb3e8" },
  { id: "mint", name: "Menta", color: "#2bc4a0" },
  { id: "grape", name: "Uva", color: "#9b6bd6" },
  { id: "sun", name: "Sol", color: "#ffc94d" },
];

const SECONDARY_OPTIONS = [
  { id: "white", name: "Blanco", color: "#ffffff" },
  { id: "pink", name: "Rosa", color: "#ff8fb1" },
  { id: "sky", name: "Cielo", color: "#4fb3e8" },
  { id: "sun", name: "Sol", color: "#ffc94d" },
  { id: "ink", name: "Tinta", color: "#22303f" },
];

const SOLE_OPTIONS = [
  { id: "white", name: "Blanco", color: "#ffffff" },
  { id: "ink", name: "Tinta", color: "#22303f" },
  { id: "mint", name: "Menta", color: "#2bc4a0" },
  { id: "coral", name: "Coral", color: "#ff6f61" },
  { id: "sun", name: "Sol", color: "#ffc94d" },
];

const PATTERN_OPTIONS = [
  { id: "liso", name: "Liso", color: "#f6f9fc" },
  { id: "rayas", name: "Rayas", color: "#e3f4fc" },
  { id: "puntos", name: "Puntos", color: "#d9f5ee" },
  { id: "olas", name: "Olas", color: "#ffe1dc" },
  { id: "zigzag", name: "Zigzag", color: "#efe4fb" },
];

const PAGE_SHAPES = [
  { type: "star", top: "6%", left: "4%", size: "30px", color: "var(--sun)", anim: "spin", parallax: 12 },
  { type: "cloud", top: "14%", right: "6%", size: "60px", color: "var(--sky)", anim: "a", parallax: 10 },
  { type: "dot", bottom: "10%", left: "10%", size: "18px", color: "var(--pink)", anim: "b", parallax: 16 },
];

export default function Personalizacion() {
  const [primary, setPrimary] = useState("sky");
  const [secondary, setSecondary] = useState("white");
  const [sole, setSole] = useState("ink");
  const [pattern, setPattern] = useState("liso");

  const findColor = (options, id) => options.find((o) => o.id === id)?.color;

  return (
    <section className="personaliza container">
      <FloatingShapes shapes={PAGE_SHAPES} />

      <header className="personaliza__header">
        <p className="badge badge--coral">Configurador</p>
        <h1>Diseña tu par</h1>
        <p className="personaliza__intro">
          Elige los colores y el detalle de tu tenis ortopédico. La vista previa se
          actualiza en tiempo real mientras decides.
        </p>
      </header>

      <div className="personaliza__grid">
        <div className="personaliza__preview">
          <ShoePreview
            primary={findColor(PRIMARY_OPTIONS, primary)}
            secondary={findColor(SECONDARY_OPTIONS, secondary)}
            sole={findColor(SOLE_OPTIONS, sole)}
            pattern={pattern}
          />
        </div>

        <aside className="personaliza__panel">
          <h2 className="personaliza__panel-title">Selecciona los detalles</h2>

          <OptionGroup
            tag="Superficie principal"
            label="Color principal"
            options={PRIMARY_OPTIONS}
            value={primary}
            onChange={setPrimary}
          />
          <OptionGroup
            tag="Panel lateral"
            label="Color secundario"
            options={SECONDARY_OPTIONS}
            value={secondary}
            onChange={setSecondary}
          />
          <OptionGroup
            tag="Base"
            label="Color de suela"
            options={SOLE_OPTIONS}
            value={sole}
            onChange={setSole}
          />
          <OptionGroup
            tag="Textura"
            label="Personaje favorito"
            options={PATTERN_OPTIONS}
            value={pattern}
            onChange={setPattern}
          />

          <div className="personaliza__more">
            <p className="badge badge--grape">Próximamente</p>
            <p>Otros detalles por verse…</p>
          </div>

          <button type="button" className="btn btn--primary personaliza__cta">
            Agregar al carrito
          </button>
        </aside>
      </div>
    </section>
  );
}
