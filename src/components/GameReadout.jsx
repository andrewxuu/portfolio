import { useGame } from '../game/GameContext.jsx'
import './GameReadout.css'

export default function GameReadout() {
  const { level, xp, xpGoal, badgeCount, badgeTotal } = useGame()
  return (
    <p className="readout mono" aria-label={`Level ${level}, ${xp} of ${xpGoal} XP, ${badgeCount} of ${badgeTotal} badges`}>
      <span><span className="readout__label">LV</span> {level}</span>
      <span><span className="readout__label">XP</span> {xp}/{xpGoal}</span>
      <span><span className="readout__label">BADGES</span> {badgeCount}/{badgeTotal}</span>
    </p>
  )
}
