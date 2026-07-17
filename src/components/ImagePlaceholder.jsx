export default function ImagePlaceholder({ label = "Aquí va una imagen", className = "", src, alt }) {
  if (src) {
    return (
      <div className={`img-frame ${className}`}>
        <img src={src} alt={alt || label} loading="lazy" />
      </div>
    );
  }

  return (
    <div className={`img-placeholder ${className}`}>
      <span>{label}</span>
    </div>
  );
}
