import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Eyebrow from '../components/Eyebrow.jsx'
import { supperClub as sc } from '../content/supperClub.js'
import { useGame } from '../game/GameContext.jsx'
import './SupperClub.css'

function Event({ event, number }) {
  const [photo, setPhoto] = useState(1)
  const [more, setMore] = useState(false)
  const id = `event-${number}`
  return (
    <section className="sc-event" aria-labelledby={`${id}-title`}>
      <div className="sc-event__photo" style={{ background: event.color }}>
        <span>Event photo {photo} of {event.photoCount}</span>
        {event.photoCount > 1 && (
          <div className="sc-event__controls">
            <button type="button" aria-label="Previous photo" onClick={() => setPhoto(photo === 1 ? event.photoCount : photo - 1)}>‹</button>
            <button type="button" aria-label="Next photo" onClick={() => setPhoto(photo === event.photoCount ? 1 : photo + 1)}>›</button>
          </div>
        )}
      </div>
      <div className="sc-event__text">
        <Eyebrow color="var(--accent-about)">{String(number).padStart(2, '0')} · {event.season}</Eyebrow>
        <h2 id={`${id}-title`} className="sc-event__title display">{event.title}</h2>
        <p className="sc-event__detail">{event.detail}</p>
        <p className="sc-event__long">{event.text}</p>
        <p className="sc-event__short">
          {more ? event.text : event.short}{' '}
          <button type="button" className="sc-event__more" aria-expanded={more} onClick={() => setMore(!more)}>
            {more ? 'Show less' : 'Read more'}
          </button>
        </p>
        <div className="sc-event__menu">
          <h3 className="eyebrow">Menu</h3>
          <ul>{event.menu.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export default function SupperClub() {
  const { earnBadge } = useGame()
  useEffect(() => { earnBadge('supper') }, [earnBadge])

  return (
    <div className="sc page">
      <header className="sc__header container">
        <Link to="/about" className="sc__back">‹ Back to About</Link>
        <Eyebrow color="var(--accent-about)">Side project</Eyebrow>
        <h1 className="sc__title display">{sc.title}</h1>
        <p className="sc__summary">{sc.summary}</p>
        <dl className="sc__meta">
          {sc.meta.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
        </dl>
      </header>

      <section className="sc__moments" aria-labelledby="moments-title">
        <div className="container"><h2 id="moments-title" className="eyebrow">Moments from the series</h2></div>
        <ul className="sc__strip" tabIndex="0" aria-label="Photos, scroll sideways">
          {sc.photos.map((c, i) => <li key={i} style={{ background: c }}>Photo</li>)}
        </ul>
      </section>

      <div className="sc__events container">
        {sc.events.map((e, i) => <Event key={e.title} event={e} number={i + 1} />)}
      </div>

      <section className="sc__people container" aria-labelledby="people-title">
        <h2 id="people-title" className="eyebrow">The people</h2>
        <ul className="sc__grid">
          {sc.people.map((c, i) => <li key={i} style={{ background: c }}>Guest photo</li>)}
        </ul>
      </section>
    </div>
  )
}
