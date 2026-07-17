import ImagePlaceholder from "./ImagePlaceholder";
import "./BranchCard.css";

export default function BranchCard({ number, name, address, hours }) {
  return (
    <article className="branch-card">
      <span className="branch-card__number" aria-hidden="true">{number}</span>
      <div className="branch-card__info">
        <h3 className="branch-card__name">{name}</h3>
        <p className="branch-card__line">{address}</p>
        <p className="branch-card__line branch-card__line--muted">{hours}</p>
      </div>
      <div className="branch-card__image">
        <ImagePlaceholder label="Aquí va una imagen" />
      </div>
    </article>
  );
}
