import "./ShoePreview.css";

const PATTERNS = {
  liso: null,
  rayas: (
    <pattern id="p-rayas" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <rect width="5" height="10" fill="currentColor" opacity="0.35" />
    </pattern>
  ),
  puntos: (
    <pattern id="p-puntos" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.6" fill="currentColor" opacity="0.4" />
    </pattern>
  ),
  olas: (
    <pattern id="p-olas" width="16" height="8" patternUnits="userSpaceOnUse">
      <path d="M0 4 Q4 0 8 4 T16 4" stroke="currentColor" strokeWidth="1.4" fill="none" opacity="0.4" />
    </pattern>
  ),
  zigzag: (
    <pattern id="p-zigzag" width="12" height="8" patternUnits="userSpaceOnUse">
      <path d="M0 8 L3 0 L6 8 L9 0 L12 8" stroke="currentColor" strokeWidth="1.4" fill="none" opacity="0.4" />
    </pattern>
  ),
};

export default function ShoePreview({ primary, secondary, sole, pattern }) {
  const patternId = pattern && pattern !== "liso" ? `p-${pattern}` : null;

  return (
    <div className="shoe-preview">
      <svg viewBox="0 0 320 200" role="img" aria-label="Vista previa del tenis personalizado">
        <defs>{Object.values(PATTERNS).filter(Boolean)}</defs>

        {/* suela */}
        <path
          d="M18 158 C18 148 30 142 46 142 L268 142 C292 142 306 150 308 164 C310 176 300 184 280 184 L44 184 C26 184 18 172 18 158 Z"
          fill={sole}
        />

        {/* cuerpo principal */}
        <path
          d="M28 140 C22 108 40 82 78 70 L190 46 C222 40 250 46 268 68 C282 84 290 106 288 130 L280 142 L46 142 C36 142 30 141 28 140 Z"
          fill={primary}
        />

        {/* panel secundario */}
        <path
          d="M78 70 C110 78 150 90 190 108 C216 118 244 126 270 130 L280 142 L120 142 C104 122 90 98 78 70 Z"
          fill={secondary}
        />

        {/* textura seleccionada, aplicada sobre el panel principal */}
        {patternId && (
          <path
            d="M28 140 C22 108 40 82 78 70 L190 46 C222 40 250 46 268 68 C282 84 290 106 288 130 L280 142 L46 142 C36 142 30 141 28 140 Z"
            fill={`url(#${patternId})`}
            className="shoe-preview__texture"
            style={{ color: secondary }}
          />
        )}

        {/* agujetas */}
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={96 + i * 24}
            y1={64 + i * 3}
            x2={122 + i * 24}
            y2={92 + i * 3}
            stroke="var(--ink)"
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  );
}
