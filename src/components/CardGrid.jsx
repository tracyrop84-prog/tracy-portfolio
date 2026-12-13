export default function CardGrid({ cards }) {
  return <div className="grid">{cards.map(([label, title, copy]) => <article className="card" key={title}><small>{label}</small><h3>{title}</h3><p>{copy}</p></article>)}</div>;
}
