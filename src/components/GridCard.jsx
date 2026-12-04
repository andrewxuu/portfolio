import { Link } from 'react-router'
import { TagList } from './Tag.jsx'
import './GridCard.css'

export default function GridCard({ to, title, summary, tags = [], color = 'var(--color-cream)' }) {
  const inner = (
    <>
      <span className="grid-card__img" style={{ background: color }}></span>
      <span className="grid-card__title">{title}</span>
      <span className="grid-card__summary">{summary}</span>
    </>
  )
  return (
    <li className="grid-card">
      {to ? <Link to={to} className="grid-card__link">{inner}</Link> : <div className="grid-card__link">{inner}</div>}
      <TagList tags={tags} />
    </li>
  )
}

export function CardGrid({ children, label }) {
  return <ul className="card-grid" aria-label={label}>{children}</ul>
}
