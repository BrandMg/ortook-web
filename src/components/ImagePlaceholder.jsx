export default function ImagePlaceholder({ label = "Aquí va una imagen", className = "" }) {
  return (
    <div className={`img-placeholder ${className}`}>
      <span>{label}</span>
    </div>
  );
}
