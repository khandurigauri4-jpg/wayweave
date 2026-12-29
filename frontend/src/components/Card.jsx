export default function Card({ icon, number, title, description, linkText }) {
  return (
    <article className="feature-card">
      <div className="card-top"><span className="feature-icon" aria-hidden="true">{icon}</span>{number && <span className="card-number">{number}</span>}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {linkText && <span className="card-link">{linkText} <span aria-hidden="true">→</span></span>}
    </article>
  );
}
