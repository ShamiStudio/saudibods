import { useCallback, useEffect, useRef, useState } from 'react'
import { SaveButton, ShareButton } from '../../ui/Actions'
import { useDragScroll } from '../../hooks/useDragScroll'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import SectionHeading from '../../components/SectionHeading'
import { about, data, events, guide, hero, library, news, plans, tools } from '../../content/home'
import './Home.css'

function ViewAll({ to }: { to: string }) {
  const { t } = useLang()
  return (
    <Link to={to} className="btn btn--ghost view-all">
      <span>{t('viewAll')}</span>
      <img loading="lazy" decoding="async" src="/assets/icon-arrow-left-linear.svg" alt="" width={18} height={18} className="flip-ltr" />
    </Link>
  )
}

function Hero() {
  const { pick, t } = useLang()
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 640px)" srcSet="/assets/hero-bg-sm.webp" />
        <img className="hero__bg" src="/assets/hero-bg.webp" alt="" fetchPriority="high" decoding="async" />
      </picture>
      <div className="container hero__inner">
        <h1 className="hero__title">{pick(hero.title)}</h1>
        <p className="hero__desc">{pick(hero.desc)}</p>
        <Link to="/about" className="btn btn--white"><span>{t('learnMore')}</span></Link>
      </div>
    </section>
  )
}

function NewsSection() {
  const { pick, t } = useLang()
  const f = news.featured
  return (
    <section className="home-news container">
      <div className="section-head-row">
        <SectionHeading tag={pick(news.tag)} title={pick(news.title)} desc={pick(news.desc)} />
        <ViewAll to="/news" />
      </div>
      <div className="home-news__grid">
        <article className="news-featured">
          <div className="news-featured__img">
            <img loading="lazy" decoding="async" src="/assets/news-featured.webp" alt="" />
          </div>
          <span className="badge-soft">
            <img loading="lazy" decoding="async" src="/assets/icon-news-2.svg" alt="" width={22} height={22} />
            {pick(news.featuredBadge)}
          </span>
          <h3 className="news-featured__title">{pick(f.title)}</h3>
          <p className="news-featured__excerpt">
            {pick(f.excerpt)} <Link to="/news/featured" className="read-more">{t('readMore')}</Link>
          </p>
          <div className="news-featured__meta">
            <div className="meta-row">
              <span className="meta-item">
                <img loading="lazy" decoding="async" src="/assets/icon-clock-linear.svg" alt="" width={21} height={21} />
                {pick(f.readTime)}
              </span>
              <span className="meta-sep" />
              <span className="meta-item">
                <img loading="lazy" decoding="async" src="/assets/icon-calendar-lg.svg" alt="" width={21} height={21} />
                {f.date}
              </span>
            </div>
            <div className="news-featured__actions">
              <SaveButton id="news:featured" className="icon-btn-plain" icon={{ src: '/assets/icon-bookmark-btn.svg', on: '/assets/icon-bookmark-btn-on.svg', w: 36, h: 44 }} />
              <ShareButton path="/news/featured" title={pick(f.title)} className="icon-btn icon-btn--primary">
                <img decoding="async" src="/assets/icon-share-white.svg" alt="" width={26} height={28} />
              </ShareButton>
            </div>
          </div>
        </article>

        <NewsList>
            {[...news.items, ...news.items].map((n, i) => (
              <article className="card news-card" key={i}>
                <div className="news-card__top">
                  <span className="news-card__cat">
                    <img loading="lazy" decoding="async" src="/assets/icon-news.svg" alt="" width={22} height={22} />
                    {pick(news.tag)}
                  </span>
                  <div className="news-card__tools">
                    <SaveButton id={`news:h${(i % news.items.length) + 1}`} icon={{ src: '/assets/icon-bookmark.svg', on: '/assets/icon-bookmark-on.svg', w: 13, h: 18 }} />
                    <ShareButton path={`/news/h${(i % news.items.length) + 1}`} title={pick(n.title)}><img decoding="async" src="/assets/icon-share.svg" alt="" width={17} height={18} /></ShareButton>
                  </div>
                </div>
                <h4 className="news-card__title">{pick(n.title)}</h4>
                <p className="news-card__excerpt">{pick(n.excerpt)}</p>
                <div className="news-card__bottom">
                  <span className="date-chip">
                    <img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" width={18} height={18} />
                    {n.date}
                  </span>
                  <Link to={`/news/h${(i % news.items.length) + 1}`} className="btn btn--sm btn--stroke">
                    {t('more')}
                    <img loading="lazy" decoding="async" src="/assets/icon-arrow-left-outline.svg" alt="" width={20} height={20} className="flip-ltr" />
                  </Link>
                </div>
              </article>
            ))}
        </NewsList>
      </div>
    </section>
  )
}

/** Vertical scroller with a custom, draggable progress thumb (design's blue track). */
function NewsList({ children }: { children: React.ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState({ h: 40, y: 0 })
  const sync = useCallback(() => {
    const el = scroller.current, tr = track.current
    if (!el || !tr) return
    const ratio = el.clientHeight / el.scrollHeight
    const h = Math.max(ratio * tr.clientHeight, 40)
    const max = el.scrollHeight - el.clientHeight
    const y = max > 0 ? (el.scrollTop / max) * (tr.clientHeight - h) : 0
    setThumb({ h: ratio >= 1 ? tr.clientHeight : h, y })
  }, [])
  useEffect(() => {
    sync()
    const ro = new ResizeObserver(sync)
    if (scroller.current) ro.observe(scroller.current)
    return () => ro.disconnect()
  }, [sync])
  const dragThumb = (e: React.PointerEvent) => {
    const el = scroller.current, tr = track.current
    if (!el || !tr) return
    e.preventDefault()
    const startY = e.clientY, startTop = el.scrollTop
    const scale = (el.scrollHeight - el.clientHeight) / (tr.clientHeight - thumb.h || 1)
    const move = (ev: PointerEvent) => { el.scrollTop = startTop + (ev.clientY - startY) * scale }
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  const jump = (e: React.MouseEvent) => {
    const el = scroller.current, tr = track.current
    if (!el || !tr || e.target !== tr) return
    const r = tr.getBoundingClientRect()
    el.scrollTo({ top: ((e.clientY - r.top) / r.height) * el.scrollHeight - el.clientHeight / 2, behavior: 'smooth' })
  }
  return (
    <div className="news-list">
      <div className="news-list__scroll" ref={scroller} onScroll={sync} tabIndex={0} aria-label="news list">
        {children}
      </div>
      <div className="news-list__track" ref={track} onClick={jump} aria-hidden>
        <span style={{ height: thumb.h, transform: `translateY(${thumb.y}px)` }} onPointerDown={dragThumb} />
      </div>
    </div>
  )
}

export function EventCard({ e }: { e: (typeof events.items)[number] }) {
  const { pick, t } = useLang()
  return (
    <article className="card event-card">
      <div className="event-card__img">
        <img loading="lazy" decoding="async" src={e.image} alt="" />
        <div className="event-card__date">
          <strong>{e.day}</strong>
          <span>{pick(e.month)}</span>
        </div>
      </div>
      <div className="event-card__chips">
        <span className="chip">
          <img loading="lazy" decoding="async" src="/assets/icon-location.svg" alt="" width={18} height={18} />
          {pick(e.location)}
        </span>
        <span className="chip">
          <img loading="lazy" decoding="async" src="/assets/icon-clock-outline.svg" alt="" width={18} height={18} />
          {pick(e.time)}
        </span>
      </div>
      <h4 className="event-card__title">{pick(e.title)}</h4>
      <p className="event-card__desc">{pick(e.desc)}</p>
      <Link to="/calendar/1" className="btn btn--sm btn--outline event-card__btn">
        {t('learnMore')}
        <img loading="lazy" decoding="async" src="/assets/icon-arrow-left-primary.svg" alt="" width={20} height={20} className="flip-ltr" />
      </Link>
    </article>
  )
}

function EventsSection() {
  const { pick, dir } = useLang()
  const track = useRef<HTMLDivElement>(null)
  useDragScroll(track)
  const scroll = (forward: boolean) => {
    const el = track.current
    if (!el) return
    const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 400
    const sign = dir === 'rtl' ? -1 : 1
    el.scrollBy({ left: (forward ? 1 : -1) * sign * (step + 16), behavior: 'smooth' })
  }
  return (
    <section className="home-events">
      <div className="container">
        <div className="section-head-row section-head-row--end">
          <SectionHeading tag={pick(events.tag)} title={pick(events.title)} />
          <ViewAll to="/calendar" />
        </div>
      </div>
      <div className="home-events__track drag-scroll" ref={track}>
        {events.items.map((e, i) => <EventCard e={e} key={i} />)}
      </div>
      <div className="slider-nav">
        <button className="slider-btn" onClick={() => scroll(false)} aria-label="previous">
          <img loading="lazy" decoding="async" src="/assets/slider-arrow-dark.svg" alt="" width={24} height={24} className="flip-ltr rot-180" />
        </button>
        <button className="slider-btn slider-btn--primary" onClick={() => scroll(true)} aria-label="next">
          <img loading="lazy" decoding="async" src="/assets/slider-arrow-white.svg" alt="" width={24} height={24} className="flip-ltr" />
        </button>
      </div>
    </section>
  )
}

function AboutSection() {
  const { pick } = useLang()
  return (
    <section className="home-about">
      <div className="logo-deco" aria-hidden>
        <img loading="lazy" decoding="async" src="/assets/logo-pattern.svg" alt="" />
        <img loading="lazy" decoding="async" src="/assets/logo-pattern.svg" alt="" />
      </div>
      <div className="container home-about__inner">
        <SectionHeading align="center" tag={pick(about.tag)} title={pick(about.title)} desc={pick(about.desc)} className="home-about__heading" />
        <div className="home-about__body">
          <div className="home-about__img"><img loading="lazy" decoding="async" src="/assets/about-image.webp" alt="" /></div>
          <div className="home-about__features">
            {about.features.map((f, i) => (
              <div className="card feature-card" key={i}>
                <span className="icon-chip icon-chip--lg"><img loading="lazy" decoding="async" src={f.icon} alt="" /></span>
                <div>
                  <h3>{pick(f.title)}</h3>
                  <p>{pick(f.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const dashPreview = {
  title: { ar: 'لوحة بيانات مجالس سعودية', en: 'Saudi Councils Analytics' },
  market: { ar: 'تاسي · نمو', en: 'TASI · Nomu' },
  kpis: [
    { v: '756', label: { ar: 'أعضاء المجالس', en: 'Board members' } },
    { v: '364', label: { ar: 'شركة مدرجة', en: 'Listed companies' } },
    { v: '88%', label: { ar: 'نسبة السعوديين', en: 'Saudi share' } },
  ],
  growthTitle: { ar: 'نمو الأعضاء السنوي', en: 'Annual member growth' },
  years: [
    { y: '2020', v: 590, h: 68 },
    { y: '2021', v: 620, h: 74 },
    { y: '2022', v: 680, h: 84 },
    { y: '2023', v: 756, h: 100 },
  ],
  sectorTitle: { ar: 'التوزيع حسب القطاع', en: 'Distribution by sector' },
  sectors: [
    { name: { ar: 'الطاقة', en: 'Energy' }, pct: 82 },
    { name: { ar: 'البنوك', en: 'Banks' }, pct: 74 },
    { name: { ar: 'التجزئة', en: 'Retail' }, pct: 61 },
    { name: { ar: 'التأمين', en: 'Insurance' }, pct: 48 },
  ],
}

function DataSection() {
  const { pick, t } = useLang()
  return (
    <section className="home-data container">
      <div className="data-card">
        <img loading="lazy" decoding="async" className="data-card__bg" src="/assets/data-bg.svg" alt="" />
        <div className="data-card__text">
          <SectionHeading light tag={pick(data.tag)} title={pick(data.title)} desc={pick(data.desc)} />
          <Link to="/data" className="btn btn--white"><span>{t('learnMore')}</span></Link>
        </div>
        <div className="data-card__visual">
          <div className="data-card__dash data-dash" aria-label={pick(dashPreview.title)}>
            <div className="data-dash__head">
              <span className="data-dash__brand">{pick(dashPreview.title)}</span>
              <span className="data-dash__pill">{pick(dashPreview.market)}</span>
            </div>
            <div className="data-dash__kpis">
              {dashPreview.kpis.map((k, i) => (
                <div key={i} className="data-dash__kpi">
                  <strong>{k.v}</strong>
                  <span>{pick(k.label)}</span>
                </div>
              ))}
            </div>
            <div className="data-dash__panels">
              <div className="data-dash__panel">
                <span className="data-dash__ptitle">{pick(dashPreview.growthTitle)}</span>
                <div className="data-dash__bars" dir="ltr">
                  {dashPreview.years.map((item) => (
                    <div key={item.y} className="data-dash__col">
                      <span className="data-dash__val">{item.v}</span>
                      <div className="data-dash__bar" style={{ height: `${item.h}%` }} />
                      <small>{item.y}</small>
                    </div>
                  ))}
                </div>
              </div>
              <div className="data-dash__panel">
                <span className="data-dash__ptitle">{pick(dashPreview.sectorTitle)}</span>
                <div className="data-dash__sectors">
                  {dashPreview.sectors.map((s, i) => (
                    <div key={i} className="data-dash__srow">
                      <div className="data-dash__smeta">
                        <span>{pick(s.name)}</span>
                        <b>{s.pct}%</b>
                      </div>
                      <span className="data-dash__strack"><span style={{ width: `${s.pct}%` }} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <span className="float-badge float-badge--top">
            <img loading="lazy" decoding="async" src="/assets/icon-chart.svg" alt="" width={22} height={22} />
            {pick(data.badge1)}
          </span>
          <span className="float-badge float-badge--bottom">
            <img loading="lazy" decoding="async" src="/assets/icon-presentation-chart.svg" alt="" width={24} height={24} />
            {pick(data.badge2)}
          </span>
        </div>
      </div>
    </section>
  )
}

function LibrarySection() {
  const { pick, t } = useLang()
  return (
    <section className="home-library">
      <div className="logo-deco" aria-hidden>
        <img loading="lazy" decoding="async" src="/assets/logo-pattern-white.svg" alt="" />
        <img loading="lazy" decoding="async" src="/assets/logo-pattern-white.svg" alt="" />
      </div>
      <div className="container home-library__inner">
        <SectionHeading light align="center" tag={pick(library.tag)} title={pick(library.title)} className="home-library__heading" />
        <div className="home-library__body">
          <span className="home-library__sub">{pick(library.subtitle)}</span>
          <div className="home-library__grid">
            {library.items.map((it, i) => (
              <div className="card lib-card" key={i}>
                <span className="lib-card__icon"><img loading="lazy" decoding="async" src={it.icon} alt="" /></span>
                <h3>{pick(it.title)}</h3>
                <p>{pick(it.desc)}</p>
              </div>
            ))}
            <div className="home-library__cta">
              <Link to="/library" className="btn btn--white"><span>{t('learnMore')}</span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="card service-card">
      <div className="service-card__head">
        <span className="icon-chip">
          {icon === 'design-tool' ? (
            <span className="design-tool-icon">
              <img loading="lazy" decoding="async" src="/assets/dt-group.svg" alt="" className="dt-a" />
              <img loading="lazy" decoding="async" src="/assets/dt-vector.svg" alt="" className="dt-b" />
              <img loading="lazy" decoding="async" src="/assets/dt-group1.svg" alt="" className="dt-c" />
              <img loading="lazy" decoding="async" src="/assets/dt-base.svg" alt="" className="dt-d" />
            </span>
          ) : (
            <img loading="lazy" decoding="async" src={icon} alt="" />
          )}
        </span>
        <h3>{title}</h3>
      </div>
      <p>{desc}</p>
    </div>
  )
}

function GuideSection() {
  const { pick, t } = useLang()
  return (
    <section className="home-split container">
      <div className="home-split__text">
        <SectionHeading tag={pick(guide.tag)} title={pick(guide.title)} desc={pick(guide.desc)} className="home-split__heading" />
        <div className="home-split__cards">
          {guide.cards.map((c, i) => <ServiceCard key={i} icon={c.icon} title={pick(c.title)} desc={pick(c.desc)} />)}
        </div>
        <Link to="/guide" className="btn btn--primary">{t('learnMore')}</Link>
      </div>
      <div className="home-split__img home-split__img--guide">
        <img loading="lazy" decoding="async" src="/assets/guide-people.webp" alt="" />
      </div>
    </section>
  )
}

function ToolsSection() {
  const { pick, t } = useLang()
  return (
    <section className="home-split home-split--reverse container">
      <div className="home-split__img home-split__img--tools">
        <img loading="lazy" decoding="async" src="/assets/tools-c12.webp" alt="" className="tools-a" />
        <img loading="lazy" decoding="async" src="/assets/tools-c13.webp" alt="" className="tools-b" />
      </div>
      <div className="home-split__text">
        <SectionHeading tag={pick(tools.tag)} title={pick(tools.title)} desc={pick(tools.desc)} className="home-split__heading" />
        <div className="home-tools__grid">
          {tools.cards.map((c, i) => <ServiceCard key={i} icon={c.icon} title={pick(c.title)} desc={pick(c.desc)} />)}
          <div className="home-tools__cta"><Link to="/tools" className="btn btn--primary">{t('learnMore')}</Link></div>
        </div>
      </div>
    </section>
  )
}

export function PlansSection() {
  const { pick, lang } = useLang()
  const [yearly, setYearly] = useState(true)
  const [selected, setSelected] = useState('business')
  const sel = plans.items.find((p) => p.id === selected)!
  return (
    <section className="home-plans">
      <div className="logo-deco" aria-hidden>
        <img loading="lazy" decoding="async" src="/assets/logo-pattern-plans-l.svg" alt="" />
        <img loading="lazy" decoding="async" src="/assets/logo-pattern-plans-r.svg" alt="" />
      </div>
      <div className="container home-plans__inner">
        <div className="home-plans__head">
          <SectionHeading align="center" tag={pick(plans.tag)} title={pick(plans.title)} desc={pick(plans.desc)} className="home-plans__heading" />
          <div className="period-toggle">
            <span>{pick(plans.m12)}</span>
            <button role="switch" aria-checked={!yearly} className={`switch${yearly ? '' : ' is-on'}`} onClick={() => setYearly(!yearly)}>
              <span />
            </button>
            <span>{pick(plans.m6)}</span>
          </div>
        </div>
        <div className="home-plans__body">
        <div className="home-plans__row">
          <div className="plan-list" role="radiogroup">
            {plans.items.map((p) => {
              const active = p.id === selected
              const price = yearly ? p.price12 : p.price6
              return (
                <button key={p.id} role="radio" aria-checked={active} className={`plan${active ? ' is-active' : ''}`} onClick={() => setSelected(p.id)}>
                  <span className="plan__name">
                    <img loading="lazy" decoding="async" src={active ? '/assets/checkbox-on.svg' : '/assets/checkbox-off.svg'} alt="" width={24} height={24} />
                    <span>{pick(p.name)}</span>
                    {p.badge && <span className="plan__badge">{pick(p.badge)}</span>}
                  </span>
                  <span className="plan__price">
                    {p.free ? pick(p.free) : (
                      <>
                        <span>{price}</span>
                        <img loading="lazy" decoding="async" src={active ? '/assets/riyal-white.svg' : '/assets/riyal-primary.svg'} alt={lang === 'ar' ? 'ريال' : 'SAR'} className="riyal" />
                      </>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="card plan-features">
            <h3>{pick(plans.includesTitle)} {pick(sel.name)}:</h3>
            <ul>
              {plans.features.map((f, i) => (
                <li key={i}>
                  <img loading="lazy" decoding="async" src="/assets/icon-check.svg" alt="" width={20} height={20} />
                  <span>{pick(f)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link to="/sign-up" className="btn btn--primary btn--xl home-plans__cta">{pick(plans.subscribe)}</Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <NewsSection />
      <EventsSection />
      <AboutSection />
      <DataSection />
      <LibrarySection />
      <GuideSection />
      <ToolsSection />
      <PlansSection />
    </>
  )
}
