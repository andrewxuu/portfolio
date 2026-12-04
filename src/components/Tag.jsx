import './Tag.css'

export default function Tag({ children, variant = 'outline' }) {
  return <li className={`tag tag--${variant}`}>{children}</li>
}

export function TagList({ tags, variant }) {
  return (
    <ul className="tag-list">
      {tags.map((t) => <Tag key={t} variant={variant}>{t}</Tag>)}
    </ul>
  )
}
