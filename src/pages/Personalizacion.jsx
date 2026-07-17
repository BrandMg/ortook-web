import { useState } from "react";
import ShoePreview from "../components/ShoePreview";
import OptionGroup from "../components/OptionGroup";
import "./Personalizacion.css";

const PRIMARY_OPTIONS = [
  { id: "energy", name: "Coral", color: "#e0502f" },
  { id: "support", name: "Verde taller", color: "#3d6b63" },
  { id: "ink", name: "Tinta", color: "#16241f" },
  { id: "sand", name: "Arena", color: "#ded6c4" },
  { id: "white", name: "Blanco", color: "#ffffff" },
];

const SECONDARY_OPTIONS = [
  { id: "white", name: "Blanco", color: "#ffffff" },
  { id: "ink", name: "Tinta", color: "#16241f" },
  { id: "energy", name: "Coral", color: "#e0502f" },
  { id: "support", name: "Verde taller", color: "#3d6b63" },
  { id: "sand", name: "Arena", color: "#ded6c4" },
];

const SOLE_OPTIONS = [
  { id: "white", name: "Blanco", color: "#ffffff" },
  { id: "ink", name: "Tinta", color: "#16241f" },
  { id: "support", name: "Verde taller", color: "#3d6b63" },
  { id: "energy", name: "Coral", color: "#e0502f" },
  { id: "sand", name: "Arena", color: "#ded6c4" },
];

const PATTERN_OPTIONS = [
  { id: "liso", name: "Liso", color: "#eef1ea" },
  { id: "rayas", name: "Rayas", color: "#d7ddd3" },
  { id: "puntos", name: "Puntos", color: "#cddbd4" },
  { id: "olas", name: "Olas", color: "#c3d3cb" },
  { id: "zigzag", name: "Zigzag", color: "#b8cac0" },
];

export default function Personalizacion() {
  const [primary, setPrimary] = useState("support");
  const [secondary, setSecondary] = useState("white");
  const [sole, setSole] = useState("ink");
  const [pattern, setPattern] = useState("liso");

  const findColor = (options, id) => options.find((o) => o.id === id)?.color;

  return (
    <section className="personaliza container">
      <header className="personaliza__header">
        <p className="spec-tag">[05] Configurador</p>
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
            tag="[a] Superficie principal"
            label="Color principal"
            options={PRIMARY_OPTIONS}
            value={primary}
            onChange={setPrimary}
          />
          <OptionGroup
            tag="[b] Panel lateral"
            label="Color secundario"
            options={SECONDARY_OPTIONS}
            value={secondary}
            onChange={setSecondary}
          />
          <OptionGroup
            tag="[c] Base"
            label="Color de suela"
            options={SOLE_OPTIONS}
            value={sole}
            onChange={setSole}
          />
          <OptionGroup
            tag="[d] Textura"
            label="Personaje favorito"
            options={PATTERN_OPTIONS}
            value={pattern}
            onChange={setPattern}
          />

          <div className="personaliza__more">
            <p className="spec-tag">[e] Próximamente</p>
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
