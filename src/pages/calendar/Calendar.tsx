import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import Pagination, { rotate } from '../../components/Pagination'
import { readTime } from '../../components/NewsCard'
import { calEvents, calendarPage as c } from '../../content/calendar'
import './Calendar.css'

export default function Calendar() {
  const { pick, lang } = useLang()
  const [page, setPage] = useState(1)
  return (
    <>
      <PageHero title={pick(c.title)}>
        <p className="page-hero__sub">{pick(c.subtitle)}</p>
      </PageHero>
      <section className="container cal-list-sec">
        <div className="cal-list">
          <div className="cal-timeline" aria-hidden>
            {calEvents.map((e) => <span key={e.id} className="cal-timeline__dot"><img loading="lazy" decoding="async" src="/assets/logo.svg" alt="" /></span>)}
          </div>
          <div className="cal-items">
            {rotate(calEvents, page, 1).map((e) => (
              <article key={e.id} className="card cal-item">
                <div className="cal-item__date"><strong>{e.day}</strong><span>{pick(e.month)}</span></div>
                <div className="cal-item__top">
                  <img loading="lazy" decoding="async" className="cal-item__logo" src={e.logo} alt="" />
                  <div className="cal-item__head">
                    <h2>{pick(e.title)}</h2>
                    <span className="chip chip--lg"><img loading="lazy" decoding="async" src="/assets/icon-clock-linear.svg" alt="" width={18} height={18} />{readTime(e.readMin, lang)}</span>
                  </div>
                </div>
                <p className="cal-item__desc">{pick(e.desc)}</p>
                <hr />
                <div className="cal-item__foot">
                  <div className="cal-item__chips">
                    <span className="chip grad-text"><img loading="lazy" decoding="async" src="/assets/icon-location.svg" alt="" width={20} height={20} /><span>{pick(e.location)}</span></span>
                    <span className="chip grad-text"><img loading="lazy" decoding="async" src="/assets/icon-3dcube.svg" alt="" width={20} height={20} /><span>{pick(e.category)}</span></span>
                  </div>
                  <Link to={`/calendar/${e.id}`} className="btn btn--outline cal-item__btn">
                    {pick(c.goMore)}
                    <img loading="lazy" decoding="async" src="/assets/icon-arrow-left-primary.svg" alt="" width={20} height={20} className="flip-ltr" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <Pagination page={page} pages={3} onChange={setPage} />
      </section>
    </>
  )
}
