import { useTheme } from '../game/ThemeContext.jsx'
import './ThemeToggle.css'

export default function ThemeToggle() {
  const [theme, setTheme] = useTheme()

  return (
    <div className="theme-toggle mono" role="group" aria-label="Color theme">
      {['light', 'dark'].map((t) => (
        <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>{t}</button>
      ))}
    </div>
  )
}
