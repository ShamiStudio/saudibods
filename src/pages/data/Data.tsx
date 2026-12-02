import { useRef, useState, type ReactNode } from 'react'
import { useDragScroll } from '../../hooks/useDragScroll'
import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import '../calendar/Calendar.css'
import '../membership/Membership.css'
import './Data.css'

type L = { ar: string; en: string }
const l = (ar: string, en: string): L => ({ ar, en })

const t = {
  title: l('البيانات', 'Data'),
  sub: l('إحصاءات دقيقة تعكس واقع أعضاء مجالس الإدارة في الشركات المدرجة بالسعودية، بما في ذلك خلفياتهم، أداؤهم، ومزاياهم المالية', 'Accurate statistics on board members of Saudi listed companies, including their backgrounds, performance and financial benefits'),
  tabs: [l('لوحة الملخص العام', 'General summary'), l('البيانات الأساسية', 'Basic data'), l('التعويضات', 'Compensation')],
  filters: [l('كلا السوقين', 'Both markets'), l('كل القطاعات', 'All sectors'), l('كل الشركات', 'All companies')],
  pdf: l('استخراج PDF', 'Export PDF'),
  filterOpts: [
    [l('السوق الرئيسية', 'Main market'), l('نمو', 'Nomu')],
    [l('البنوك', 'Banks'), l('التأمين', 'Insurance'), l('الطاقة', 'Energy'), l('التجزئة', 'Retail'), l('العقارات', 'Real estate')],
    [l('مصرف الراجحي', 'Al Rajhi Bank'), l('جرير', 'Jarir'), l('صافولا', 'Savola'), l('بن داوود', 'BinDawood')],
  ],
  overview: l('لمحة عامة:', 'Overview:'),
  companies5: l('5 شركة', '5 companies'), aramco: l('أرامكو السعودية', 'Saudi Aramco'),
  market: l('السوق المالية الرئيسية TASI', 'Main market TASI'), sector: l('قطاع الطاقة', 'Energy sector'),
  totalMembers: l('إجمالي عدد الأعضاء:', 'Total members:'),
  totalBoard: l('إجمالي عدد أعضاء المجالس', 'Total board members'), women: l('امرأة', 'Women'), men: l('رجل', 'Men'),
  nationalities: l('الجنسيات:', 'Nationalities:'), saudi: l('سعودي', 'Saudi'), nonSaudi: l('غير سعودي', 'Non-Saudi'),
  nonSaudiTitle: l('الجنسيات غير السعودية', 'Non-Saudi nationalities'),
  capacity: l('صفة العضوية:', 'Membership capacity:'), exec: l('تنفيذي', 'Executive'), nonExec: l('غير تنفيذي', 'Non-executive'), indep: l('مستقل', 'Independent'),
  ratios: l('النسب المختارة:', 'Selected ratios:'), compare: l('المقارنة مع:', 'Compare with:'),
  r1: l('معدل عدد أعضاء المجلس الواحد', 'Average members per board'), r2: l('نسبة السعوديين من بين الأعضاء', 'Share of Saudi members'),
  r3: l('معدل عمر الأعضاء', 'Average member age'), r4: l('معدل عدد عضويات العضو في مجالس أخرى', 'Average memberships in other boards'),
  b1: l('6.8 عضو', '6.8 members'), b2: l('%88', '88%'), b3: l('52 سنة', '52 years'), b4: l('401 عضوية', '401 memberships'),
  note: l('بناءً على 155 عضو متوفر البيانات', 'Based on 155 members with available data'),
  cases: l('الحالات خلال العام:', 'Cases during the year:'),
  newBoards: l('عدد المجالس المنتخبة الجديـدة', 'New elected boards'), boardResign: l('استقالات أعضاء المجالس', 'Board member resignations'),
  commResign: l('استقالات أعضاء اللجان', 'Committee member resignations'), boardAppoint: l('التعيينات المباشرة لأعضاء المجالس', 'Direct board appointments'),
  commAppoint: l('التعيينات المباشرة لأعضاء اللجان', 'Direct committee appointments'),
  term: l('دورة المجلس', 'Board term'), start: l('تاريخ البداية : 02/02/2024', 'Start date: 02/02/2024'), end: l('تاريخ النهاية : 01/02/2028', 'End date: 01/02/2028'),
  meetings: l('الاجتماعات:', 'Meetings:'),
  totalComp: l('إجمالي التعويضات', 'Total compensation'), boardAndComm: l('مجلس الإدارة واللجان التابعة', 'Board and committees'),
  boardComp: l('تعويضات عضويات المجالس', 'Board membership compensation'), commComp: l('تعويضات عضويات اللجان التابعة', 'Committee membership compensation'),
  compTrend: l('تطور إجمالي التعويضات:', 'Total compensation trend:'), selected: l('أرقام مختارة:', 'Selected figures:'),
  chairComp: l('تعويضات رئيس مجلس الإدارة', 'Chairman compensation'), avgComp: l('معدل تعويضات عضو مجلس الإدارة', 'Average board member compensation'),
  remComm: l('إجمالي تعويضات أعضاء لجان المكافآت والترشيحات', 'Total remuneration & nominations committee compensation'), execComm: l('اللجان التنفيذية', 'Executive committees'),
  avgMember: l('معدل تعويضات العضو', 'Average member compensation'),
}

function Card({ icon, title, children, className = '', action }: { icon?: string; title?: ReactNode; children: ReactNode; className?: string; action?: ReactNode }) {
  return (
    <section className={`card dt-card ${className}`}>
      {title && <header className="dt-card__head"><h3>{icon && <img loading="lazy" decoding="async" src={icon} alt="" width={30} height={30} />}{title}</h3>{action}</header>}
      {children}
    </section>
  )
}

function Stat({ icon = '/assets/mp/user.svg', value, label, big }: { icon?: string; value: ReactNode; label: ReactNode; big?: boolean }) {
  return (
    <div className={`dt-stat${big ? ' dt-stat--big' : ''}`}>
      {big ? <span className="dt-stat__ico"><img loading="lazy" decoding="async" src={icon} alt="" /></span> : <img loading="lazy" decoding="async" src={icon} alt="" width={24} height={24} />}
      <i /><b>{value}</b><i /><span>{label}</span>
    </div>
  )
}

function Riyal({ v, white }: { v: string; white?: boolean }) {
  return <span className="dt-riyal">{v}<img loading="lazy" decoding="async" src={white ? '/assets/riyal-white.svg' : '/assets/riyal-primary.svg'} alt="" className="riyal" /></span>
}

function StackedBars({ data, currency }: { data: { year: string; total: number }[]; currency?: boolean }) {
  const max = 900
  return (
    <div className="dt-bars" dir="ltr">
      <div className="dt-bars__axis">{[900, 800, 700, 600, 500].map((v) => <span key={v}>{v}</span>)}<span>0</span></div>
      <div className="dt-bars__plot">
        {data.map((d) => (
          <div key={d.year} className="dt-bars__col">
            <div className="dt-bars__stack" style={{ height: `${((d.total - 400) / (max - 400)) * 100}%` }}>
              <em>{currency ? <Riyal v={String(d.total)} /> : d.total}</em>
              <span style={{ flex: 1 }} /><span style={{ flex: 2.5 }} /><span style={{ flex: 2.5 }} /><span style={{ flex: 4 }} />
            </div>
            <small>{d.year}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

function Donut() {
  const { pick } = useLang()
  const segs = [
    { v: 4, c: '#3a7ccc', label: l('كندي', 'Canadian') }, { v: 8, c: '#ffc233', label: l('مصري', 'Egyptian') },
    { v: 15, c: '#d6e6f7', label: l('غير محدد', 'Unspecified') }, { v: 15, c: '#cfd5dc', label: l('أخرى', 'Other') },
    { v: 5, c: '#8ab6e8', label: l('بريطاني', 'British') }, { v: 5, c: '#1f63b3', label: l('أمريكي', 'American') },
    { v: 3, c: '#1a4f8f', label: l('ألماني', 'German') },
  ]
  const total = segs.reduce((a, s) => a + s.v, 0)
  let acc = 0
  const R = 70, r = 42, gap = 0.03
  const arc = (a0: number, a1: number) => {
    const p = (a: number, rad: number) => [100 + rad * Math.sin(a), 100 - rad * Math.cos(a)]
    const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R), [x2, y2] = p(a1, r), [x3, y3] = p(a0, r)
    const large = a1 - a0 > Math.PI ? 1 : 0
    return `M${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${large} 0 ${x3},${y3} Z`
  }
  return (
    <div className="dt-donut">
      <p className="dt-donut__title">{pick(t.nonSaudiTitle)}</p>
      <div className="dt-donut__wrap">
        <svg viewBox="0 0 200 200" width="250" height="250" role="img" aria-label={pick(t.nonSaudiTitle)}>
          {segs.map((s, i) => {
            const a0 = (acc / total) * Math.PI * 2 + gap
            acc += s.v
            const a1 = (acc / total) * Math.PI * 2 - gap
            return <path key={i} d={arc(a0, a1)} fill={s.c} />
          })}
        </svg>
        <ul className="dt-donut__legend">
          {segs.map((s, i) => <li key={i}><i style={{ background: s.c }} /><b className={s.c === '#ffc233' ? 'is-gold' : ''}>{s.v}</b>{pick(s.label)}</li>)}
        </ul>
      </div>
    </div>
  )
}

function Ratios({ title, icon, values, bars, filters }: { title: L; icon: string; values: string[]; bars: L[] | string[]; filters: number }) {
  const { pick } = useLang()
  const labels = [t.r1, t.r2, t.r3, t.r4]
  const widths = [48, 81, 73, 60]
  return (
    <Card icon={icon} title={pick(title)} action={
      <div className="dt-compare"><span>{pick(t.compare)}</span>{t.filters.slice(0, filters).map((f, i) => (
        <label key={i} className="dt-mini"><select defaultValue="" aria-label={pick(f)}><option value="">{pick(f)}</option>{t.filterOpts[i].map((o, j) => <option key={j} value={j}>{pick(o)}</option>)}</select><img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" width={14} height={14} /></label>
      ))}</div>
    }>
      <div className="dt-ratios">
        <div className="mp-rows">
          {labels.map((x, i) => <div key={i} className="mp-row dt-ratio"><img loading="lazy" decoding="async" src="/assets/mp/meetings-head.svg" alt="" width={22} height={22} className="mp-row__icon" /><span className="mp-row__cell">{pick(x)}</span><span className="mp-row__cell dt-ratio__v">{values[i]}</span></div>)}
        </div>
        <div className="dt-hbars">
          {bars.map((b, i) => <div key={i} className="dt-hbar"><span className="dt-hbar__track"><span style={{ width: `${widths[i]}%` }} /></span><b>{typeof b === 'string' ? b : pick(b)}</b></div>)}
        </div>
      </div>
      {filters === 2 && <p className="dt-note"><img loading="lazy" decoding="async" src="/assets/icon-info.svg" alt="" width={16} height={16} />{pick(t.note)}</p>}
    </Card>
  )
}

function CompanyCard({ name, members }: { name: L; members: number }) {
  const { pick } = useLang()
  return (
    <Card className="dt-company">
      <h2>{pick(name)}</h2>
      <div className="dt-company__box"><span>{pick(t.market)}</span><hr /><span>{pick(t.sector)}</span></div>
      <p className="dt-company__members"><img loading="lazy" decoding="async" src="/assets/mp/meetings-head.svg" alt="" width={20} height={20} />{pick(t.totalMembers)} <b>{members}</b></p>
    </Card>
  )
}

function Cases({ compact }: { compact?: boolean }) {
  const { pick } = useLang()
  return (
    <Card icon="/assets/icon-chart.svg" title={pick(t.cases)} className={compact ? '' : 'dt-cases--wide'}>
      <div className="dt-cases">
        {!compact && <div className="dt-case dt-case--full"><span className="dt-stat__ico"><img loading="lazy" decoding="async" src="/assets/mp/meetings-head.svg" alt="" /></span><i /><b>05</b><i /><span>{pick(t.newBoards)}</span></div>}
        <div className="dt-case"><span className="dt-stat__ico"><img loading="lazy" decoding="async" src="/assets/mp/user.svg" alt="" /></span><i /><b>25</b><i /><span>{pick(t.boardResign)}</span></div>
        <div className="dt-case"><span className="dt-stat__ico"><img loading="lazy" decoding="async" src="/assets/mp/user.svg" alt="" /></span><i /><b>15</b><i /><span>{pick(t.commResign)}</span></div>
        <div className="dt-case"><span className="dt-stat__ico"><img loading="lazy" decoding="async" src="/assets/mp/s-financial.svg" alt="" /></span><i /><b>05</b><i /><span>{pick(t.boardAppoint)}</span></div>
        <div className="dt-case"><span className="dt-stat__ico"><img loading="lazy" decoding="async" src="/assets/mp/user.svg" alt="" /></span><i /><b>15</b><i /><span>{pick(t.commAppoint)}</span></div>
      </div>
    </Card>
  )
}

const years = [{ year: '2020', total: 590 }, { year: '2021', total: 620 }, { year: '2022', total: 680 }, { year: '2023', total: 756 }]

function Summary() {
  const { pick } = useLang()
  return (
    <>
      <div className="dt-row dt-row--side">
        <Card className="dt-company"><h2>{pick(t.companies5)}</h2><div className="dt-company__box"><span>{pick(t.market)}</span><hr /><span>{pick(t.sector)}</span></div><p className="dt-company__members"><img loading="lazy" decoding="async" src="/assets/mp/meetings-head.svg" alt="" width={20} height={20} />{pick(t.totalMembers)} <b>25</b></p></Card>
        <Card icon="/assets/mp/rewards.svg" title={pick(t.overview)}>
          <div className="dt-overview">
            <div className="dt-total"><b>756</b><span>{pick(t.totalBoard)}</span></div>
            <div className="dt-overview__stats"><Stat value="125" label={pick(t.women)} /><Stat value="650" label={pick(t.men)} /></div>
            <StackedBars data={years} />
          </div>
        </Card>
      </div>
      <div className="dt-row dt-row--2">
        <Card icon="/assets/mp/s-performance.svg" title={pick(t.capacity)}>
          <div className="dt-stack"><Stat value="15" label={pick(t.exec)} /><Stat value="24" label={pick(t.nonExec)} /><Stat value="24" label={pick(t.indep)} /></div>
        </Card>
        <Card icon="/assets/mp/meetings-head.svg" title={pick(t.nationalities)}>
          <div className="dt-pair"><Stat value="15" label={pick(t.saudi)} /><Stat value="24" label={pick(t.nonSaudi)} /></div>
          <Donut />
        </Card>
      </div>
      <Ratios title={t.ratios} icon="/assets/icon-chart.svg" values={['7.50', '% 76.2', '+ 48.5', '3.20']} bars={[t.b1, t.b2, t.b3, t.b4]} filters={2} />
      <Cases />
    </>
  )
}

function Basic() {
  const { pick } = useLang()
  return (
    <>
      <div className="dt-row dt-row--side">
        <CompanyCard name={t.aramco} members={7} />
        <Card icon="/assets/mp/rewards.svg" title={pick(t.overview)}>
          <div className="dt-overview dt-overview--simple">
            <div className="dt-total"><b>756</b><span>{pick(t.totalBoard)}</span></div>
            <div className="dt-overview__stats"><Stat value="125" label={pick(t.women)} /><Stat value="650" label={pick(t.men)} /></div>
          </div>
        </Card>
      </div>
      <div className="dt-row dt-row--2">
        <Card icon="/assets/mp/s-performance.svg" title={pick(t.capacity)}>
          <div className="dt-stack"><Stat value="15" label={pick(t.exec)} /><Stat value="24" label={pick(t.nonExec)} /><Stat value="24" label={pick(t.indep)} /></div>
        </Card>
        <Card icon="/assets/mp/meetings-head.svg" title={pick(t.nationalities)}>
          <div className="dt-stack"><Stat value="650" label={pick(t.saudi)} /><Stat value="156" label={pick(t.nonSaudi)} /></div>
        </Card>
      </div>
      <Ratios title={t.ratios} icon="/assets/icon-chart.svg" values={['7.50', '% 76.2', '+ 48.5', '3.20']} bars={[t.b1, t.b2, t.b3, t.b4]} filters={2} />
      <div className="dt-row dt-row--side">
        <Card icon="/assets/mp/rewards.svg" title={pick(t.capacity)} className="dt-term">
          <h4>{pick(t.term)}</h4>
          <span className="mp-nom"><img loading="lazy" decoding="async" src="/assets/mp/cal-cell.svg" alt="" width={46} height={32} className="flip-ltr" /><span>{pick(t.start)}</span></span>
          <span className="mp-nom"><img loading="lazy" decoding="async" src="/assets/mp/cal-cell.svg" alt="" width={46} height={32} className="flip-ltr" /><span>{pick(t.end)}</span></span>
        </Card>
        <Cases compact />
      </div>
      <Ratios title={t.meetings} icon="/assets/mp/meetings-head.svg" values={['7.50', '% 76.2', '+ 48.5', '3.20']} bars={['4.2', '4.3', '4.4', '3.2']} filters={3} />
    </>
  )
}

function Compensation() {
  const { pick } = useLang()
  return (
    <>
      <div className="dt-row dt-row--side">
        <CompanyCard name={t.aramco} members={7} />
        <Card icon="/assets/mp/rewards.svg" title={pick(t.overview)}>
          <div className="dt-comp-overview">
            <div className="dt-amount dt-amount--big"><span>{pick(t.totalComp)}</span><Riyal v="2,350,000,000" /><span>{pick(t.boardAndComm)}</span></div>
            <div className="dt-comp-overview__side">
              <div className="dt-amount"><Riyal v="1,111,000,000" /><span>{pick(t.boardComp)}</span></div>
              <div className="dt-amount"><Riyal v="2,350,000,000" /><span>{pick(t.commComp)}</span></div>
            </div>
          </div>
        </Card>
      </div>
      <div className="dt-row dt-row--side dt-row--side-wide">
        <Card icon="/assets/mp/s-financial.svg" title={pick(t.selected)} className="dt-selected">
          <div className="dt-amount"><Riyal v="1,200,000" /><span>{pick(t.chairComp)}</span></div>
          <div className="dt-amount"><Riyal v="950,000" /><span>{pick(t.avgComp)}</span></div>
        </Card>
        <Card icon="/assets/icon-chart.svg" title={pick(t.compTrend)}><StackedBars data={years} currency /></Card>
      </div>
      <div className="dt-row dt-row--4">
        {[t.remComm, t.remComm, t.execComm, t.remComm].map((x, i) => (
          <Card key={i} className="dt-comm">
            <div className="dt-amount dt-amount--lg"><Riyal v="26,500,000" /><span>{pick(x)}</span></div>
            <div className="dt-amount dt-amount--lg"><Riyal v="250,000" /><span>{pick(t.avgMember)}</span></div>
          </Card>
        ))}
      </div>
    </>
  )
}

export default function Data() {
  const { pick } = useLang()
  const [tab, setTab] = useState(0)
  const tabsRef = useRef<HTMLDivElement>(null)
  useDragScroll(tabsRef)
  return (
    <>
      <PageHero title={pick(t.title)}><p className="page-hero__sub">{pick(t.sub)}</p></PageHero>
      <div className="mp-tabs">
        <div className="container mp-tabs__inner drag-scroll" role="tablist" ref={tabsRef}>
          {t.tabs.map((x, i) => <button key={i} role="tab" aria-selected={tab === i} className={`mp-tab${tab === i ? ' is-active' : ''}`} onClick={() => setTab(i)}>{pick(x)}</button>)}
        </div>
      </div>
      <div className="mp-filters">
        <div className="container mp-filters__inner dt-filters">
          {t.filters.map((f, i) => (
            <label key={i} className="mp-filter"><select defaultValue="" aria-label={pick(f)}><option value="">{pick(f)}</option>{t.filterOpts[i].map((o, j) => <option key={j} value={j}>{pick(o)}</option>)}</select><img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" width={20} height={20} /></label>
          ))}
          <label className="mp-filter"><select defaultValue="2023" aria-label="year">{['2023', '2022', '2021', '2020'].map((y) => <option key={y}>{y}</option>)}</select><img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" width={20} height={20} /></label>
          <button type="button" className="btn btn--primary dt-pdf" onClick={() => window.print()}><img loading="lazy" decoding="async" src="/assets/mp/import-white.svg" alt="" width={18} height={18} />{pick(t.pdf)}</button>
        </div>
      </div>
      <div className="container dt-body">
        {tab === 0 && <Summary />}
        {tab === 1 && <Basic />}
        {tab === 2 && <Compensation />}
      </div>
    </>
  )
}
