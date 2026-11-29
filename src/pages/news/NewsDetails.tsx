import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DetailActions } from '../../ui/Actions'
import { useLang } from '../../i18n/LanguageContext'
import { useSwipe } from '../../hooks/useSwipe'
import PersonCard from '../../components/PersonCard'
import { newsDetail as d } from '../../content/news'
import { people } from '../../content/people'
import { readTime } from '../../components/NewsCard'
import './NewsDetails.css'

export default function NewsDetails() {
  const { pick, lang } = useLang()
  const { id = '1' } = useParams()
  const [start, setStart] = useState(0)
  const swipe = useSwipe(() => setStart((start + 1) % people.length), () => setStart((start - 1 + people.length) % people.length))
  return (
    <>
      <nav className="breadcrumb" aria-label="breadcrumb">
        <div className="container breadcrumb__inner">
          <Link to="/news">{pick(d.breadcrumbParent)}</Link>
          <img loading="lazy" decoding="async" src="/assets/breadcrumb-chevron.svg" alt="" width={16} height={16} className="flip-ltr" />
          <span className="breadcrumb__current">{pick(d.title)}</span>
        </div>
      </nav>

      <section className="nd-head">
        <img loading="lazy" decoding="async" className="nd-head__deco" src="/assets/detail-pattern.svg" alt="" aria-hidden />
        <div className="container nd-head__inner">
          <div className="nd-head__title">
            <div className="nd-head__chips">
              <span className="tag nd-chip"><img loading="lazy" decoding="async" src="/assets/icon-news.svg" alt="" width={18} height={18} />{pick(d.top)}</span>
              <span className="tag nd-chip"><img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" width={18} height={18} />{pick(d.today)}</span>
            </div>
            <h1>{pick(d.title)}</h1>
            <div className="nd-head__tags">
              {d.tags.map((tg, i) => <span key={i} className="nd-tag">{pick(tg)}</span>)}
            </div>
          </div>
          <div className="nd-hero-img">
            <img loading="lazy" decoding="async" src="/assets/news/detail-hero.webp" alt="" />
          </div>
          <div className="nd-head__meta">
            <span className="tag nd-chip nd-chip--regular"><img loading="lazy" decoding="async" src="/assets/icon-clock-linear.svg" alt="" width={18} height={18} />{readTime(5, lang)}</span>
            <DetailActions id={`news:${id}`} path={`/news/${id}`} title={pick(d.title)} />
          </div>
        </div>
      </section>

      <article className="container nd-body">
        <h2>{pick(d.introTitle)}</h2>
        {d.body.map((p, i) => <p key={i} className={p.lead ? 'is-lead' : ''}>{pick(p)}</p>)}
      </article>

      <section className="container nd-related">
        <h2 className="section-title">{pick(d.relatedTitle)}</h2>
        <div className="nd-related__grid swipeable" {...swipe}>
          {[...people.slice(start), ...people.slice(0, start)].map((p) => <PersonCard key={p.id} p={p} />)}
        </div>
        <div className="slider-nav">
          <button className="slider-btn" onClick={() => setStart((start - 1 + people.length) % people.length)} aria-label="previous">
            <img loading="lazy" decoding="async" src="/assets/slider-arrow-dark.svg" alt="" width={24} height={24} className="flip-ltr rot-180" />
          </button>
          <button className="slider-btn slider-btn--primary" onClick={() => setStart((start + 1) % people.length)} aria-label="next">
            <img loading="lazy" decoding="async" src="/assets/slider-arrow-white.svg" alt="" width={24} height={24} className="flip-ltr" />
          </button>
        </div>
      </section>
    </>
  )
}
