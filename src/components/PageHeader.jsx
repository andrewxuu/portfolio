import './PageHeader.css'

export default function PageHeader({ before, highlight, accent, subtitle, id }) {
  return (
    <header className="page-header">
      <h1 id={id} className="page-header__title display">
        {before} <span style={{ color: accent }}>{highlight}</span>
      </h1>
      {subtitle && <p className="page-header__sub">{subtitle}</p>}
    </header>
  )
}
