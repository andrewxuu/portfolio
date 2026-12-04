import './Placeholder.css'

export function Lines({ count = 4 }) {
  return (
    <div className="ph-lines" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <span key={i}></span>)}
    </div>
  )
}

export function ImageBox({ color = 'var(--color-cream)', height = 440, label, className = '' }) {
  return (
    <div className={`ph-image ${className}`} style={{ background: color, '--h': `${height}px` }} role="img" aria-label={label ?? 'Image placeholder'}>
      {label && <span>{label}</span>}
    </div>
  )
}
