import { Link } from 'react-router'
import XpPill from './XpPill.jsx'
import { TagList } from './Tag.jsx'
import './FanCard.css'

export default function FanCard({ to, title, summary, tags = [], color, label, xp, rotate = 0 }) {
  return (
    <li className="fan-card" style={{ '--rotate': `${rotate}deg`, background: color }}>
      <Link to={to} className="fan-card__link">
        <span className="fan-card__top">
          {xp ? <XpPill xp={xp} /> : <span></span>}
          <span className="fan-card__label">{label}</span>
        </span>
        <span className="fan-card__body">
          <span className="fan-card__title display">{title}</span>
          <span className="fan-card__summary">{summary}</span>
        </span>
      </Link>
      <div className="fan-card__tags"><TagList tags={tags} variant="card" /></div>
    </li>
  )
}

export function CardFan({ children, label }) {
  return <ul className="card-fan" aria-label={label}>{children}</ul>
}
