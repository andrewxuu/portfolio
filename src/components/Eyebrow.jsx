export default function Eyebrow({ children, color, as: Tag = 'p' }) {
  return <Tag className="eyebrow" style={{ color }}>{children}</Tag>
}
