import { useRef, useState, type ReactNode } from 'react'
import { useDragScroll } from '../../hooks/useDragScroll'
import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import { SAMPLE_PDF, useDownload } from '../../ui/Actions'
import { useToast } from '../../ui/Toast'
import Modal from '../../ui/Modal'
import { Guides, MyCv, Opportunities, Requests } from './MembershipTabs'
import { mp, panels, sidebar, type PanelId } from '../../content/membership'
import '../calendar/Calendar.css'
import './Membership.css'

type L = { ar: string; en: string }

function Panel({ icon, title, action, children, className = '' }: { icon: string; title: ReactNode; action?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={`card mp-panel ${className}`}>
      <header className="mp-panel__head">
        <h3><img loading="lazy" decoding="async" src={icon} alt="" width={32} height={32} />{title}</h3>
        {action}
      </header>
      {children}
    </section>
  )
}

function Rows({ rows, icon, tick }: { rows: ReactNode[][]; icon?: string; tick?: boolean }) {
  return (
    <div className="mp-rows">
      {rows.map((cells, i) => (
        <div key={i} className="mp-row">
          {icon && <img loading="lazy" decoding="async" src={icon} alt="" width={24} height={24} className="mp-row__icon" />}
          {tick && <span className="mp-tick"><img loading="lazy" decoding="async" src="/assets/mp/tick.svg" alt="" /></span>}
          {cells.map((c, j) => <span key={j} className="mp-row__cell">{c}</span>)}
        </div>
      ))}
    </div>
  )
}

function PdfBtn({ small, name }: { small?: boolean; name?: string }) {
  const { pick } = useLang()
  const download = useDownload()
  return (
    <button type="button" className={`btn btn--primary mp-pdf${small ? ' mp-pdf--sm' : ''}`} onClick={() => download(name)}>
      <img loading="lazy" decoding="async" src="/assets/mp/import-white.svg" alt="" width={20} height={20} />{pick(mp.pdf)}
    </button>
  )
}

function Crumbs() {
  const { pick } = useLang()
  return (
    <div className="mp-crumbs">
      <div className="mp-crumbs__row">
        {mp.crumbs.map((c, i) => <span key={i}>{pick(c)}</span>)}
      </div>
      <div className="mp-crumbs__row mp-crumbs__row--logo">
        <span className="mp-logo"><img loading="lazy" decoding="async" src="/assets/mp/alrajhi.webp" alt="" /></span>
        <span>{pick(mp.crumbs[2])}</span>
      </div>
    </div>
  )
}

function PanelContent({ id }: { id: PanelId }) {
  const { pick, lang } = useLang()
  const p = panels
  const download = useDownload()
  const toast = useToast()
  const [history, setHistory] = useState(false)
  const [open, setOpen] = useState(false)
  const [reminded, setReminded] = useState(false)
  switch (id) {
    case 'compensation': {
      const c = p.compensation
      return (
        <>
          <Panel icon="/assets/mp/school.svg" title={pick(c.title)} action={<button type="button" className="btn btn--primary mp-btn" onClick={() => setHistory(true)}>{pick(c.history)}</button>}>
            <div className="mp-text">
              <p className="mp-lead">{pick(c.lead)}</p>
              <p>{pick(c.intro)}<strong>{pick(c.introStrong)}</strong></p>
              <ul>{c.items.map((x, i) => <li key={i}>{pick(x)}</li>)}</ul>
            </div>
          </Panel>
          <Panel icon="/assets/mp/school.svg" title={pick(c.policyTitle)} action={<PdfBtn name="remuneration-policy.pdf" />} className={`mp-panel--center${open ? ' mp-policy-open' : ''}`}>
            <div className="mp-text mp-text--clamp">{c.policyText.map((x, i) => <p key={i}>{pick(x)}</p>)}</div>
            <button type="button" className="btn btn--primary mp-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? (lang === 'ar' ? 'عرض أقل' : 'Show less') : pick(mp.more)}<img loading="lazy" decoding="async" src="/assets/mp/arrow-white.svg" alt="" width={15} height={15} className="flip-ltr" style={{ transform: open ? 'rotate(90deg)' : undefined }} /></button>
          </Panel>
          <Panel icon="/assets/mp/business.svg" title={pick(c.waiverTitle)}>
            <div className="mp-waivers">
              {c.waivers.map((w) => (
                <div key={w.year} className="mp-waiver"><span className="mp-year">{w.year}</span><i /><p>{pick(w.text)}</p></div>
              ))}
            </div>
          </Panel>
          <Modal open={history} onClose={() => setHistory(false)} title={pick(c.waiverTitle)}>
            <ul className="modal__list">{c.waivers.map((w) => <li key={w.year}><b>{w.year}</b><span>{pick(w.text)}</span></li>)}</ul>
          </Modal>
        </>
      )
    }
    case 'reports':
      return (
        <Panel icon="/assets/mp/reports-head.svg" title={pick(p.reports.title)}>
          <Rows tick rows={p.reports.rows.map((y) => [pick(p.reports.name), <strong key="y">{y}</strong>, <PdfBtn key="b" small name={`annual-report-${y}.pdf`} />])} />
        </Panel>
      )
    case 'policies':
      return (
        <Panel icon="/assets/mp/reports-head.svg" title={pick(p.policies.title)}>
          <div className="mp-table-head">{p.policies.head.map((h, i) => <span key={i}>{pick(h)}</span>)}</div>
          <Rows rows={p.policies.rows.map(([n, y]) => [pick(n), <strong key="y">{y}</strong>, <span key="a" className="mp-actions"><a className="mp-eye" href={SAMPLE_PDF} target="_blank" rel="noopener noreferrer" aria-label={lang === 'ar' ? 'معاينة' : 'Preview'}><img loading="lazy" decoding="async" src="/assets/icon-eye.svg" alt="" /></a><PdfBtn small name={`policy-${y}.pdf`} /></span>])} />
        </Panel>
      )
    case 'performance': {
      const c = p.performance
      return (
        <Panel icon="/assets/mp/meetings-head.svg" title={pick(c.title)}>
          <div className="mp-matrix">
            <div className="mp-matrix__row mp-matrix__row--head"><span className="mp-matrix__name" />{c.years.map((y) => <span key={y}>{y}</span>)}</div>
            {c.rows.map((r, i) => (
              <div key={i} className="mp-matrix__row">
                <span className="mp-matrix__name"><span className="mp-tick"><img loading="lazy" decoding="async" src="/assets/mp/tick.svg" alt="" /></span>{pick(r.name)}</span>
                {r.v.map((v, j) => <span key={j}>{v}</span>)}
              </div>
            ))}
          </div>
        </Panel>
      )
    }
    case 'events':
      return <>{p.events.map((e, i) => (
        <Panel key={i} icon={e.icon} title={pick(e.title)}>
          <Rows icon="/assets/mp/time.svg" rows={e.rows.map((r) => r.map((c, j) => (j === 0 ? <strong key={j}>{pick(c as L)}</strong> : pick(c as L))))} />
        </Panel>
      ))}</>
    case 'committees':
      return <>{p.committees.map((c, i) => (
        <Panel key={i} icon={c.icon} title={pick(c.title)}>
          <Rows icon="/assets/mp/user.svg" rows={c.rows.map((r) => r.map((x) => pick(x)))} />
        </Panel>
      ))}</>
    case 'board': {
      const b = p.board
      return (
        <>
          <Panel icon="/assets/mp/meetings-head.svg" title={pick(b.current)}>
            <div className="mp-facts">{b.facts.map((f, i) => <span key={i}><img loading="lazy" decoding="async" src={i === 0 ? '/assets/mp/meetings-head.svg' : '/assets/icon-calendar-outline.svg'} alt="" width={20} height={20} />{pick(f)}</span>)}</div>
            <Rows icon="/assets/mp/user.svg" rows={b.rows.map((r) => r.map((x) => pick(x)))} />
          </Panel>
          {[0, 1].map((k) => (
            <Panel key={k} icon="/assets/mp/meetings-head.svg" title={pick(b.previous)}>
              <Rows icon="/assets/mp/user.svg" rows={b.prev.map((r) => r.map((x) => pick(x)))} />
            </Panel>
          ))}
        </>
      )
    }
    case 'financial': {
      const f = p.financial
      const max = Math.max(...f.bars)
      return (
        <>
          <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/s-financial.svg" alt="" width={28} height={28} />{pick(f.title)}</h3>
          <div className="mp-fin">
            <div className="mp-fin__stats">
              {f.stats.map((s, i) => (
                <div key={i} className={`card mp-stat${i === 1 ? ' is-active' : ''}`}>
                  <span>{pick(s)}</span>
                  <strong>{f.value}<img loading="lazy" decoding="async" src={i === 1 ? '/assets/riyal-white.svg' : '/assets/riyal-primary.svg'} alt="" className="riyal" /></strong>
                </div>
              ))}
            </div>
            <div className="card mp-chart">
              <span className="mp-chart__title"><span className="mp-chart__ico"><img loading="lazy" decoding="async" src="/assets/icon-chart.svg" alt="" /></span>{pick(f.chartTitle)}</span>
              <div className="mp-chart__bars" dir="ltr">
                {f.bars.map((v, i) => (
                  <div key={i} className="mp-bar"><em>{v}</em><span style={{ height: `${(v / max) * 100}%` }} /></div>
                ))}
              </div>
              <div className="mp-chart__axis" dir="ltr"><span>2018</span><small>{pick(f.chartNote)}</small><span>2024</span></div>
            </div>
          </div>
        </>
      )
    }
    case 'general': {
      const g = p.general
      return (
        <>
          <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/rewards.svg" alt="" width={28} height={28} />{pick(g.title)}</h3>
          <div className="card mp-box"><Rows tick rows={g.facts.map((x) => [pick(x)])} /></div>
          <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/rewards.svg" alt="" width={28} height={28} />{pick(g.activity)}</h3>
          <div className="card mp-box"><p className="mp-text">{pick(p.nomination.lorem)}</p></div>
          <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/meetings-head.svg" alt="" width={28} height={28} />{pick(g.other)}</h3>
          {[g.strategy, g.perf].map((t, i) => (
            <Panel key={i} icon="/assets/mp/reports-head.svg" title={pick(t)} action={<button type="button" className="btn btn--primary mp-btn mp-btn--sm" onClick={() => download(i === 0 ? 'strategy.pdf' : 'performance.pdf')}>{pick(g.file)}<img loading="lazy" decoding="async" src="/assets/mp/import-white.svg" alt="" width={18} height={18} /></button>}>
              <p className="mp-text">{pick(p.nomination.lorem)}</p>
            </Panel>
          ))}
        </>
      )
    }
    case 'nomination': {
      const n = p.nomination
      return (
        <>
          <Panel icon="/assets/mp/nomination-head.svg" title={pick(n.title)} className="mp-panel--center">
            <div className="card mp-nom-grid">
              {n.facts.map(([k, v], i) => (
                <div key={i} className="mp-nom"><img loading="lazy" decoding="async" src="/assets/mp/cal-cell.svg" alt="" width={46} height={32} className="flip-ltr" /><span><b>{pick(k)}</b> {pick(v)}</span></div>
              ))}
            </div>
            <button type="button" className={`btn btn--primary mp-btn${reminded ? ' is-on' : ''}`} aria-pressed={reminded} onClick={() => { setReminded(!reminded); toast(reminded ? (lang === 'ar' ? 'تم إلغاء التذكير' : 'Reminder cancelled') : (lang === 'ar' ? 'سنذكّرك عند فتح باب الترشح' : "We'll remind you when nominations open"), reminded ? 'info' : 'success') }}>{reminded ? (lang === 'ar' ? 'تم تفعيل التذكير' : 'Reminder on') : pick(n.remind)}<img loading="lazy" decoding="async" src="/assets/mp/bell.svg" alt="" width={22} height={22} /></button>
          </Panel>
          <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/reports-head.svg" alt="" width={28} height={28} />{pick(n.mechTitle)}</h3>
          <div className="card mp-box"><p className="mp-text">{pick(n.lorem)}</p></div>
          <Panel icon="/assets/mp/nomination-head.svg" title={pick(n.receiveTitle)} className="mp-panel--center">
            <p className="mp-text">{pick(n.lorem)}</p>
            <div className="mp-btns"><button type="button" className="btn btn--primary mp-btn" onClick={() => download('nomination-forms.pdf')}>{pick(n.forms)}</button><button type="button" className="btn btn--outline mp-btn" onClick={() => download('board-member-cv-template.pdf')}>{pick(n.cv)}</button></div>
          </Panel>
        </>
      )
    }
  }
}

function Landing() {
  const { pick } = useLang()
  const d = mp.landing
  return (
    <section className="card mp-landing">
      <p className="mp-landing__notice"><img loading="lazy" decoding="async" src="/assets/mp/bell.svg" alt="" width={18} height={18} />{pick(d.notice)}</p>
      <div className="mp-landing__stats">
        <div className="mp-landing__stat"><span className="mp-landing__ico"><img loading="lazy" decoding="async" src="/assets/mp/pie-white.svg" alt="" /></span><i /><strong>21</strong><span>{pick(d.sectors)}</span></div>
        <div className="mp-landing__stat"><span className="mp-landing__ico"><img loading="lazy" decoding="async" src="/assets/mp/briefcase-white.svg" alt="" /></span><i /><strong>364</strong><span>{pick(d.companies)}</span></div>
      </div>
      <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/rewards.svg" alt="" width={28} height={28} />{pick(d.profileTitle)}</h3>
      <div className="mp-landing__grid"><Rows tick rows={d.items.map((x) => [pick(x)])} /></div>
    </section>
  )
}

export default function Membership() {
  const { pick } = useLang()
  const [tab, setTab] = useState(1)
  const [company, setCompany] = useState('0')
  const [panel, setPanel] = useState<PanelId>('compensation')
  const tabsRef = useRef<HTMLDivElement>(null)
  const sideRef = useRef<HTMLElement>(null)
  useDragScroll(tabsRef)
  useDragScroll(sideRef)
  return (
    <>
      <PageHero title={pick(mp.title)}><p className="page-hero__sub">{pick(mp.sub)}</p></PageHero>
      <div className="mp-tabs">
        <div className="container mp-tabs__inner drag-scroll" role="tablist" ref={tabsRef}>
          {mp.tabs.map((t, i) => (
            <button key={i} role="tab" aria-selected={tab === i} className={`mp-tab${tab === i ? ' is-active' : ''}`} onClick={() => setTab(i)}>{pick(t)}</button>
          ))}
        </div>
      </div>
      <div className="mp-filters">
        <div className="container mp-filters__inner">
          {([['market', mp.markets], ['sector', mp.sectors], ['company', mp.companies]] as const).map(([k, opts]) => (
            <label key={k} className="mp-filter">
              <span>{pick(mp.filters[k])}</span>
              <select value={k === 'company' ? company : undefined} defaultValue={k === 'company' ? undefined : ''} onChange={k === 'company' ? (e) => setCompany(e.target.value) : undefined}>
                <option value="">{pick(mp.filters.all)}</option>
                {opts.map((o, i) => <option key={i} value={String(i)}>{pick(o)}</option>)}
              </select>
              <img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" width={20} height={20} />
            </label>
          ))}
        </div>
      </div>
      <div className="container mp-body">
        {tab === 0 ? <Opportunities onOpen={() => { setTab(1); setCompany('0'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
        : tab === 2 ? <MyCv />
        : tab === 3 ? <Requests onBrowse={() => setTab(0)} />
        : tab === 4 ? <Guides />
        : company === '' ? <Landing /> : (
          <>
            <aside className="mp-side drag-scroll" ref={sideRef}>
              {sidebar.map((s, i) => (
                <div key={s.id}>
                  {i > 0 && <hr />}
                  <button className={`mp-side__item${panel === s.id ? ' is-active' : ''}`} onClick={() => setPanel(s.id)}>
                    <img loading="lazy" decoding="async" src={panel === s.id && s.id === 'compensation' ? '/assets/mp/s-compensation-white.svg' : s.icon} alt="" width={24} height={24} />
                    {pick(s.label)}
                  </button>
                </div>
              ))}
            </aside>
            <div className="mp-content">
              <Crumbs />
              <PanelContent key={panel} id={panel} />
            </div>
          </>
        )}
      </div>
    </>
  )
}
