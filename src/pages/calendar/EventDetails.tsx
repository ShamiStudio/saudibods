import { Link, useParams } from 'react-router-dom'
import { DetailActions } from '../../ui/Actions'
import { site } from '../../content/site'
import { useLang } from '../../i18n/LanguageContext'
import CenterGallery from '../../components/CenterGallery'
import { calEvents, calendarPage, eventDetail as d } from '../../content/calendar'
import '../news/NewsDetails.css'
import './EventDetails.css'

export default function EventDetails() {
  const { pick } = useLang()
  const { id = '1' } = useParams()
  const e = calEvents[0]
  return (
    <>
      <nav className="breadcrumb" aria-label="breadcrumb">
        <div className="container breadcrumb__inner">
          <Link to="/calendar">{pick(calendarPage.title)}</Link>
          <img loading="lazy" decoding="async" src="/assets/breadcrumb-chevron.svg" alt="" width={16} height={16} />
          <span className="breadcrumb__current">{pick(e.title)}</span>
        </div>
      </nav>

      <section className="nd-head ev-head">
        <img loading="lazy" decoding="async" className="nd-head__deco" src="/assets/detail-pattern.svg" alt="" aria-hidden />
        <div className="container nd-head__inner ev-head__inner">
          <div className="ev-head__title">
            <div className="nd-head__chips ev-chips">
              <span className="chip chip--lg"><img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" width={18} height={18} />{d.date}</span>
              <span className="chip chip--lg"><img loading="lazy" decoding="async" src="/assets/icon-clock-outline.svg" alt="" width={18} height={18} />{pick(d.time)}</span>
            </div>
            <h1>{pick(e.title)}</h1>
            <div className="ev-head__row">
              <div className="ev-head__meta">
                <DetailActions id={`event:${id}`} path={`/calendar/${id}`} title={pick(e.title)} />
                <span className="chip ev-loc grad-text"><img loading="lazy" decoding="async" src="/assets/icon-location.svg" alt="" width={20} height={20} /><span>{pick(e.location)}</span></span>
              </div>
            </div>
          </div>
          <CenterGallery images={d.gallery} />
        </div>
      </section>

      <article className="container nd-body ev-body">
        <p className="is-lead ev-lead">{pick(d.lead)}</p>
        {d.body.map((p, i) => <p key={i} className={p.lead ? 'is-lead' : ''}>{pick(p)}</p>)}
        <a href={site.eventUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary ev-link">{pick(d.link)}<img loading="lazy" decoding="async" src="/assets/icon-link.svg" alt="" width={24} height={24} /></a>
      </article>
    </>
  )
}
