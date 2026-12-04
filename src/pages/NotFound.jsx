import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import Eyebrow from '../components/Eyebrow.jsx'
import deer from '../assets/deer.svg'
import cloud from '../assets/cloud.svg'
import bottle from '../assets/bottle.svg'
import bottleTall from '../assets/bottle-tall.svg'
import { useGame } from '../game/GameContext.jsx'
import './NotFound.css'

const noSteps = ['Continue?', 'Are you sure?', 'Really sure?', 'Okay, stay as long as you like.']

export default function NotFound() {
  const [count, setCount] = useState(9)
  const [step, setStep] = useState(0)
  const { earnBadge } = useGame()
  const done = step === noSteps.length - 1

  useEffect(() => { earnBadge('lost') }, [earnBadge])

  useEffect(() => {
    if (done || count === 0) return
    const t = setTimeout(() => setCount(count - 1), 1000)
    return () => clearTimeout(t)
  }, [count, done])

  return (
    <div className="lost page container">
      <header className="lost__header">
        <Eyebrow color="var(--accent-work)">Error 404</Eyebrow>
        <h1 className="lost__title display">Game over.</h1>
        <p className="lost__text">You wandered off the map. Play a round, or head home.</p>
      </header>

      <div className="lost__game" role="img" aria-label="A pixel deer standing in front of three water bottles">
        <div className="lost__hud mono">
          <span>LV. 1</span>
          <span>HI 00240&emsp;00045 XP</span>
        </div>
        <img src={cloud} alt="" className="lost__cloud lost__cloud--a" width="60" height="22" />
        <img src={cloud} alt="" className="lost__cloud lost__cloud--b" width="60" height="22" />
        <img src={deer} alt="" className="lost__deer" width="70" height="80" />
        <div className="lost__bottles">
          <img src={bottle} alt="" width="23" height="52" />
          <img src={bottleTall} alt="" width="27" height="63" />
          <img src={bottle} alt="" width="23" height="52" />
        </div>
        <div className="lost__ground"></div>
        <div className="lost__start">
          <p>Press <kbd>Space</kbd> to start</p>
          <p className="lost__hint">Jump the water bottles. Every 100 points is 1 XP.</p>
        </div>
      </div>

      <div className="lost__continue" aria-live="polite">
        <p className="lost__prompt">
          <strong>{noSteps[step]}</strong>
          {!done && <span className="lost__count mono">{count}</span>}
          {!done && <span className="lost__pause">(pauses while you play)</span>}
        </p>
        <div className="lost__actions">
          <Button to="/">Yes, take me home</Button>
          {!done && <Button variant="soft" onClick={() => { setStep(step + 1); setCount(9) }}>No</Button>}
        </div>
      </div>
    </div>
  )
}
