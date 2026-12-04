import { Link } from 'react-router'
import './Button.css'

function Arrow() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1 0.800049L9 5.00005L1 9.20005V0.800049Z" fill="currentColor" />
    </svg>
  )
}

export default function Button({ to, href, variant = 'solid', children, ...rest }) {
  const cls = `btn btn--${variant}`
  const inner = <>{children}<Arrow /></>
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button type="button" className={cls} {...rest}>{inner}</button>
}
