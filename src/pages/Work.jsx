import PageHeader from '../components/PageHeader.jsx'
import FanCard, { CardFan } from '../components/FanCard.jsx'
import GridCard, { CardGrid } from '../components/GridCard.jsx'
import { projects } from '../content/projects.js'
import './Listing.css'

const rotations = [-5, 2, 5]
const more = Array.from({ length: 3 }, (_, i) => ({ id: i, title: 'Project title', summary: 'One-line description of the project.', tags: ['Tag'] }))

export default function Work() {
  return (
    <div className="listing page container">
      <PageHeader
        before="selected"
        highlight="work"
        accent="var(--accent-work)"
        subtitle="Projects where I took an idea from research to something people can use."
      />
      <CardFan label="Case studies">
        {projects.map((p, i) => (
          <FanCard
            key={p.slug}
            to={`/work/${p.slug}`}
            title={p.title}
            summary={p.summary}
            tags={p.tags.slice(0, 2)}
            color={p.color}
            label="Case study"
            xp={i === 0 ? p.xp : null}
            rotate={rotations[i % rotations.length]}
          />
        ))}
      </CardFan>
      <section aria-labelledby="more-work">
        <h2 id="more-work" className="listing__heading">More projects</h2>
        <CardGrid label="More projects">
          {more.map((m) => <GridCard key={m.id} {...m} />)}
        </CardGrid>
      </section>
    </div>
  )
}
