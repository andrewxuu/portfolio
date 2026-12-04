import { toolIcons } from '../content/toolIcons.js'

export default function ToolIcon({ name, size = 22 }) {
  const d = toolIcons[name]
  if (!d) return null
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true" focusable="false">
      <path d={d} fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  )
}
