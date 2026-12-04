import { useEffect } from 'react'
import logo from '../assets/logo.svg'
import { useGame } from '../game/GameContext.jsx'
import './AchievementToast.css'

export default function AchievementToast() {
  const { toast, clearToast } = useGame()

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(clearToast, 4200)
    return () => clearTimeout(t)
  }, [toast, clearToast])

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          <span className="toast__badge"><img src={logo} width="28" height="23" alt="" /></span>
          <span className="toast__text">
            <span className="toast__eyebrow">ACHIEVEMENT UNLOCKED</span>
            <span className="toast__title">{toast.title}</span>
            <span className="toast__detail">{toast.text}</span>
          </span>
        </div>
      )}
    </div>
  )
}
