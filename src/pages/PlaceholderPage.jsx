import "./PlaceholderPage.css";

export default function PlaceholderPage({ tag, title, copy }) {
  return (
    <section className="placeholder container">
      <p className="badge badge--mint">{tag}</p>
      <h1>{title}</h1>
      <p className="placeholder__copy">{copy}</p>
      <div className="placeholder__box img-placeholder">
        <span>Contenido en construcción</span>
      </div>
    </section>
  );
}
