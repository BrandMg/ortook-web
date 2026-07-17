import "./OptionGroup.css";

export default function OptionGroup({ label, tag, options, value, onChange }) {
  return (
    <fieldset className="option-group">
      <legend>
        <span className="badge badge--mint">{tag}</span>
        <span className="option-group__label">{label}</span>
      </legend>
      <div className="option-group__swatches" role="radiogroup" aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={value === opt.id}
            aria-label={opt.name}
            title={opt.name}
            className={`swatch ${value === opt.id ? "is-selected" : ""}`}
            style={{ background: opt.color }}
            onClick={() => onChange(opt.id)}
          />
        ))}
      </div>
      <p className="option-group__value">{options.find((o) => o.id === value)?.name}</p>
    </fieldset>
  );
}
