import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Eyebrow from '../components/Eyebrow.jsx'
import { ImageBox, Lines } from '../components/Placeholder.jsx'
import { caseStudySections, projects } from '../content/projects.js'
import { useGame } from '../game/GameContext.jsx'
import NotFound from './NotFound.jsx'
import './CaseStudy.css'

const sectionImages = ['#f0d9cf', '#eadfcb', '#dce8df']

export default function CaseStudy() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const [active, setActive] = useState(caseStudySections[0].id)
  const { addXp, earnBadge } = useGame()

  useEffect(() => {
    if (!project) return
    addXp(`case-${project.slug}`, project.xp)
    earnBadge('case-study')
  }, [project, addXp, earnBadge])

  useEffect(() => {
    const els = caseStudySections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [slug])

  if (!project) return <NotFound />

  const meta = [
    ['Role', project.role],
    ['Team', project.team],
    ['Timeline', project.timeline],
    ['Tools', project.tools],
  ]

  return (
    <article className="case page">
      <header className="case__header container">
        <Eyebrow color="var(--accent-work)">Case study</Eyebrow>
        <h1 className="case__title display">{project.title}</h1>
        <p className="case__summary">{project.summary}</p>
        <dl className="case__meta">
          {meta.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <ImageBox color="#d9e4ec" height={600} label="Hero image" />
      </header>

      <div className="case__body container">
        <nav className="case__menu" aria-label="Sections">
          <ul>
            {caseStudySections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="case__sections">
          {caseStudySections.map((s, i) => (
            <section key={s.id} id={s.id} className="case__section" aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="case__h2 display">{s.label}</h2>
              <Lines count={5} />
              {i % 2 === 0 && <ImageBox color={sectionImages[(i / 2) % sectionImages.length]} height={440} label="Image" />}
            </section>
          ))}
        </div>
      </div>

      <footer className="case__next container">
        <Eyebrow color="var(--accent-work)">Next project</Eyebrow>
        <Link to={`/work/${next.slug}`} className="case__next-title display">{next.title}</Link>
      </footer>
    </article>
  )
}
