import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import deer from '../assets/deer.svg'
import cracker from '../assets/cracker.svg'
import { site } from '../content/site.js'
import './Footer.css'

const topScores = [
  { name: 'maya', score: 412 },
  { name: 'jk', score: 305 },
  { name: 'sam', score: 250 },
]

export default function Footer() {
  const [facingLeft, setFacingLeft] = useState(false)
  const [hop, setHop] = useState(false)
  const [found, setFound] = useState(false)
  const deerRef = useRef(null)

  useEffect(() => {
    function onMove(e) {
      const box = deerRef.current?.getBoundingClientRect()
      if (box) setFacingLeft(e.clientX < box.left + box.width / 2)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  function play() {
    setHop(true)
    setTimeout(() => setHop(false), 600)
  }

  return (
    <footer className="footer dot-grid">
      <div className="footer__head">
        <div>
          <h2 className="footer__title">deer dash</h2>
          <p className="footer__hint mono">tap the deer<span className="footer__hint-desktop"> or press space</span> to play</p>
        </div>
        <div className="footer__best mono" aria-label="Scores">
          <p><strong>BEST 0</strong></p>
          <p>TOP {topScores[0].score}</p>
        </div>
        <div className="scoreboard mono">
          <table>
            <caption className="visually-hidden">Top scores</caption>
            <thead>
              <tr><th scope="col"><span className="visually-hidden">Rank</span></th><th scope="col">TOP 3</th><th scope="col"><span className="visually-hidden">Score</span></th></tr>
            </thead>
            <tbody>
              {topScores.map((s, i) => (
                <tr key={s.name}><td>{i + 1}</td><td>{s.name}</td><td>{s.score}</td></tr>
              ))}
              <tr className="scoreboard__you"><td>★</td><td>your best</td><td>0</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="footer__stage">
        <button
          ref={deerRef}
          type="button"
          className={`footer__deer${hop ? ' is-hopping' : ''}${facingLeft ? ' is-left' : ''}`}
          onClick={play}
          aria-label="Play deer dash"
        >
          <img src={deer} width="70" height="80" alt="" />
          <span className="footer__bubble">Play?</span>
        </button>
        {!found && (
          <button type="button" className="footer__cracker" onClick={() => setFound(true)} aria-label="Hidden deer cracker">
            <img src={cracker} width="19" height="19" alt="" />
          </button>
        )}
        <span className="footer__ground" aria-hidden="true"></span>
      </div>

      <div className="footer__bottom">
        <nav aria-label="Footer">
          <ul className="footer__links">
            <li><Link to="/work">work</Link></li>
            <li><Link to="/writing">writing</Link></li>
            <li><Link to="/about">about</Link></li>
            <li><a href={site.resume} download>resume</a></li>
          </ul>
        </nav>
        <p className="footer__credit mono">
          <span>built with react + vite</span>
          <span className="footer__sep" aria-hidden="true"> · </span>
          <span>© 2026 andrew xu</span>
        </p>
      </div>
    </footer>
  )
}
