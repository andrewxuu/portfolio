import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Eyebrow from '../components/Eyebrow.jsx'
import ToolIcon from '../components/ToolIcon.jsx'
import { ImageBox, Lines } from '../components/Placeholder.jsx'
import { about } from '../content/about.js'
import { badges } from '../game/badges.js'
import { useGame } from '../game/GameContext.jsx'
import './About.css'

function Rows({ items }) {
  return (
    <ul className="about__rows">
      {items.map((r) => (
        <li key={r.title + r.org}>
          <span><strong>{r.title}</strong>{r.org && <> · {r.org}</>}</span>
          {r.date && <span className="about__date">{r.date}</span>}
        </li>
      ))}
    </ul>
  )
}

function Quotes() {
  const [i, setI] = useState(0)
  const q = about.quotes[i]
  return (
    <figure className="about__quote">
      <blockquote className="display">&ldquo;{q.text}&rdquo;</blockquote>
      <figcaption>{q.by}</figcaption>
      <div className="about__dots" role="group" aria-label="Choose a quote">
        {about.quotes.map((x, n) => (
          <button key={x.by} type="button" aria-label={`Quote ${n + 1}`} aria-pressed={n === i} onClick={() => setI(n)}></button>
        ))}
      </div>
    </figure>
  )
}

function Achievements() {
  const { earned } = useGame()
  const [open, setOpen] = useState(true)
  return (
    <section className="about__achievements" aria-labelledby="ach-title">
      <div className="about__ach-head">
        <h2 id="ach-title" className="about__ach-title">You&apos;ve unlocked {earned.length} of {badges.length} achievements</h2>
        <button type="button" className="about__ach-toggle" aria-expanded={open} aria-controls="ach-grid" onClick={() => setOpen(!open)}>
          {open ? 'Hide' : 'Show'}
        </button>
      </div>
      {open && (
        <ul id="ach-grid" className="about__ach-grid">
          {badges.map((b) => {
            const got = earned.includes(b.id)
            return (
              <li key={b.id} className={got ? 'is-earned' : 'is-locked'}>
                <span className="about__ach-icon" aria-hidden="true">{got ? b.icon : '?'}</span>
                <span className="about__ach-name">{got ? b.title : 'Locked'}</span>
                <span className="about__ach-text">{got ? b.text : `Hint: ${b.hint}`}</span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default function About() {
  const { earnBadge } = useGame()
  useEffect(() => { earnBadge('about') }, [earnBadge])

  return (
    <div className="about page container">
      <section className="about__intro">
        <div className="about__intro-text">
          <h1 className="about__title display">Hey, I&apos;m <span>Andrew</span></h1>
          <p className="about__focus">{about.focus}</p>
          <Lines count={6} />
        </div>
        <div className="about__photos">
          <ImageBox color="#b7c9d8" height={360} label="Photo" />
          <ImageBox color="#e3c2b8" height={260} label="Photo" />
        </div>
      </section>

      <section className="about__block" aria-labelledby="exp-title">
        <h2 id="exp-title" className="about__h2 display">Experience</h2>
        <Rows items={about.experience} />
      </section>

      <section className="about__block" aria-labelledby="edu-title">
        <h2 id="edu-title" className="about__h2 display">Education</h2>
        <Rows items={about.education} />
      </section>

      <section className="about__block" aria-labelledby="extra-title">
        <h2 id="extra-title" className="about__h2 display">Extracurriculars</h2>
        <Rows items={about.extracurriculars} />
      </section>

      <section className="about__block" aria-labelledby="talks-title">
        <h2 id="talks-title" className="about__h2 display">Talks and presentations</h2>
        <ul className="about__rows">
          {about.talks.map((t) => (
            <li key={t.title} className="about__talk">
              <span><strong>{t.title}</strong></span>
              <span className="about__date">{t.date}</span>
              <ul className="about__venues">
                {t.venues.map((v) => (
                  <li key={v.name}><span>{v.name}</span><span className="about__date">{v.date}</span></li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="about__block" aria-labelledby="tools-title">
        <h2 id="tools-title" className="about__h2 display">What I use</h2>
        <p className="about__lede">Tools I reach for most</p>
        <ul className="about__tools">
          {about.tools.map((t) => (
            <li key={t}><ToolIcon name={t} />{t}</li>
          ))}
        </ul>
      </section>

      <section className="about__block" aria-labelledby="also-title">
        <h2 id="also-title" className="about__h2 display">I also...</h2>
        <ul className="about__also">
          <li>
            <Link to="/supper-club" className="about__side about__side--supper">
              <Eyebrow>Side project</Eyebrow>
              <span className="about__side-title display">The Supper Club</span>
              <span>Four student dinners and 230+ guests. I led event coordination.</span>
              <span className="about__side-more">Read the story ▸</span>
            </Link>
          </li>
          <li>
            <div className="about__side">
              <Eyebrow>Side interest</Eyebrow>
              <span className="about__side-title display">Side interest card</span>
              <Lines count={2} />
            </div>
          </li>
        </ul>
      </section>

      <Achievements />
      <Quotes />
    </div>
  )
}
