import { Link } from 'react-router'
import Hero from '../components/Hero/Hero.jsx'
import XpPill from '../components/XpPill.jsx'
import { TagList } from '../components/Tag.jsx'
import { projects } from '../content/projects.js'
import './Home.css'

export default function Home() {
  return (
    <>
      <Hero />
      <section className="home-work container" aria-labelledby="home-work-title">
        <h2 id="home-work-title" className="visually-hidden">Case studies</h2>
        <ul className="home-work__list">
          {projects.map((p, i) => (
            <li key={p.slug} className="home-work__item">
              <Link to={`/work/${p.slug}`} className="home-work__cover" style={{ background: p.color }} aria-label={`${p.title} case study`}>
                {i === 0 && <XpPill xp={p.xp} />}
              </Link>
              <h3 className="home-work__title display"><Link to={`/work/${p.slug}`}>{p.title}</Link></h3>
              <p className="home-work__summary">{p.summary}</p>
              <TagList tags={p.tags} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
