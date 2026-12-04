export default function XpPill({ xp = 50, className = '' }) {
  return <span className={`xp-pill ${className}`}>+{xp} XP</span>
}
