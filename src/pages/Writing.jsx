import PageHeader from '../components/PageHeader.jsx'
import FanCard, { CardFan } from '../components/FanCard.jsx'
import GridCard, { CardGrid } from '../components/GridCard.jsx'
import { articles } from '../content/articles.js'
import './Listing.css'

const rotations = [-4, 4]
const more = Array.from({ length: 3 }, (_, i) => ({ id: i, title: 'Article title', summary: 'A one-line summary of the article.', tags: ['Tag'] }))

export default function Writing() {
  return (
    <div className="listing page container">
      <PageHeader
        before="collected"
        highlight="writings"
        accent="var(--accent-writing)"
        subtitle="Essays and teardowns on how games and apps make people think."
      />
      <CardFan label="Featured writing">
        {articles.map((a, i) => (
          <FanCard
            key={a.slug}
            to={`/writing/${a.slug}`}
            title={a.title}
            summary={a.summary}
            tags={a.tags}
            color={a.color}
            label={a.date}
            rotate={rotations[i % rotations.length]}
          />
        ))}
      </CardFan>
      <section aria-labelledby="more-writing">
        <h2 id="more-writing" className="listing__heading">More writing</h2>
        <CardGrid label="More writing">
          {more.map((m) => <GridCard key={m.id} {...m} />)}
        </CardGrid>
      </section>
    </div>
  )
}
