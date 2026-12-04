import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import Eyebrow from '../components/Eyebrow.jsx'
import { TagList } from '../components/Tag.jsx'
import { ImageBox, Lines } from '../components/Placeholder.jsx'
import { articles } from '../content/articles.js'
import { useGame } from '../game/GameContext.jsx'
import NotFound from './NotFound.jsx'
import './Article.css'

export default function Article() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)
  const others = articles.filter((a) => a.slug !== slug)
  const { earnBadge } = useGame()

  useEffect(() => {
    if (article) earnBadge('reader')
  }, [article, earnBadge])

  if (!article) return <NotFound />

  return (
    <article className="article page container">
      <header className="article__header">
        <TagList tags={article.tags} />
        <h1 className="article__title display">{article.title}</h1>
        <p className="article__summary">{article.summary}</p>
        <p className="article__meta">{article.date} · {article.readTime}</p>
      </header>
      <ImageBox color="#d9e4ec" height={420} label="Lead image" />
      <div className="article__body">
        <Lines count={6} />
        <h2 className="article__h2 display">Section heading</h2>
        <Lines count={5} />
        <figure className="article__figure">
          <ImageBox color="#f0d9cf" height={360} label="Figure" />
          <figcaption>A caption for the figure.</figcaption>
        </figure>
        <Lines count={4} />
        <blockquote className="article__quote">A key line pulled from the article.</blockquote>
        <Lines count={5} />
      </div>
      {others.length > 0 && (
        <aside className="article__more" aria-labelledby="more-writing-title">
          <Eyebrow color="var(--accent-writing)" as="h2"><span id="more-writing-title">More writing</span></Eyebrow>
          <ul>
            {others.map((a) => (
              <li key={a.slug}><Link to={`/writing/${a.slug}`} className="display">{a.title}</Link></li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  )
}
