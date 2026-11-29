import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { mp } from '../../content/membership'
import { useDownload } from '../../ui/Actions'

type L = { ar: string; en: string }
const l = (ar: string, en: string): L => ({ ar, en })

const txt = {
  oppTitle: l('فرص الترشح المفتوحة حالياً', 'Open nomination opportunities'),
  deadline: l('آخر موعد للترشح:', 'Deadline:'),
  seats: l('مقاعد شاغرة', 'vacant seats'),
  details: l('عرض ملف الشركة', 'View company profile'),
  cvTitle: l('سيرتك الذاتية في الدليل', 'Your CV in the guide'),
  cvText: l('أنشئ سيرتك الذاتية المهنية وأدرجها في دليل الخبراء ليتمكن أصحاب القرار من الوصول إليك عند توفر فرص عضوية مناسبة.', 'Create your professional CV and list it in the experts guide so decision-makers can reach you when suitable board seats open.'),
  cvBtn: l('إنشاء / تحديث السيرة', 'Create / update CV'),
  cvTemplate: l('تحميل نموذج السيرة', 'Download CV template'),
  reqTitle: l('لا توجد طلبات ترشيح حالياً', 'No nomination requests yet'),
  reqText: l('عند تقديمك على فرصة ترشح ستظهر هنا حالة طلبك ومراحل مراجعته.', 'When you apply for an opportunity, its status and review stages will appear here.'),
  reqBtn: l('استعرض الفرص المتاحة', 'Browse available opportunities'),
}

const opportunities = [
  { company: l('سينومي سنترز', 'Cenomi Centers'), sector: l('العقارات', 'Real estate'), seats: 9, deadline: '2025/04/10' },
  { company: l('صافولا', 'Savola'), sector: l('الأغذية', 'Food'), seats: 11, deadline: '2025/04/22' },
  { company: l('بن داوود القابضة', 'BinDawood Holding'), sector: l('التجزئة', 'Retail'), seats: 7, deadline: '2025/05/03' },
]

const guides = [
  { name: 'nomination-request-form.pdf', meta: '240 KB . 12 Jan, 2025', title: l('نموذج طلب الترشح', 'Nomination request form') },
  { name: 'board-member-cv-template.pdf', meta: '180 KB . 12 Jan, 2025', title: l('نموذج السيرة الذاتية لعضو المجلس', 'Board member CV template') },
  { name: 'independence-declaration.pdf', meta: '96 KB . 03 Feb, 2025', title: l('إقرار الاستقلالية', 'Independence declaration') },
  { name: 'nomination-guide.pdf', meta: '1.2 MB . 20 Feb, 2025', title: l('دليل الترشح لعضوية مجالس الإدارة', 'Board nomination guide') },
]

export function Opportunities({ onOpen }: { onOpen: () => void }) {
  const { pick } = useLang()
  return (
    <section className="card mp-landing mp-tabpane">
      <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/nomination-head.svg" alt="" width={28} height={28} />{pick(txt.oppTitle)}</h3>
      <div className="mp-opps">
        {opportunities.map((o, i) => (
          <article key={i} className="mp-opp">
            <div className="mp-opp__head"><h4>{pick(o.company)}</h4><span className="chip">{pick(o.sector)}</span></div>
            <p><b>{o.seats}</b> {pick(txt.seats)}</p>
            <p className="mp-opp__date"><img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" width={18} height={18} />{pick(txt.deadline)} <b dir="ltr">{o.deadline}</b></p>
            <button type="button" className="btn btn--primary mp-btn" onClick={onOpen}>{pick(txt.details)}</button>
          </article>
        ))}
      </div>
    </section>
  )
}

export function MyCv() {
  const { pick } = useLang()
  const download = useDownload()
  return (
    <section className="card mp-landing mp-tabpane mp-tabpane--center">
      <span className="form-done__ico"><img loading="lazy" decoding="async" src="/assets/mp/user.svg" alt="" width={30} height={30} /></span>
      <h3 className="mp-tabpane__title">{pick(txt.cvTitle)}</h3>
      <p className="mp-tabpane__text">{pick(txt.cvText)}</p>
      <div className="mp-btns">
        <Link to="/guide/request" className="btn btn--primary mp-btn">{pick(txt.cvBtn)}</Link>
        <button type="button" className="btn btn--outline mp-btn" onClick={() => download('board-member-cv-template.pdf')}>{pick(txt.cvTemplate)}</button>
      </div>
    </section>
  )
}

export function Requests({ onBrowse }: { onBrowse: () => void }) {
  const { pick } = useLang()
  return (
    <section className="card mp-landing mp-tabpane mp-tabpane--center">
      <span className="form-done__ico"><img loading="lazy" decoding="async" src="/assets/mp/reports-head.svg" alt="" width={30} height={30} /></span>
      <h3 className="mp-tabpane__title">{pick(txt.reqTitle)}</h3>
      <p className="mp-tabpane__text">{pick(txt.reqText)}</p>
      <button type="button" className="btn btn--primary mp-btn" onClick={onBrowse}>{pick(txt.reqBtn)}</button>
    </section>
  )
}

export function Guides() {
  const { pick } = useLang()
  const download = useDownload()
  return (
    <section className="card mp-landing mp-tabpane">
      <h3 className="mp-subtitle"><img loading="lazy" decoding="async" src="/assets/mp/reports-head.svg" alt="" width={28} height={28} />{pick(mp.tabs[4])}</h3>
      <div className="mp-guides">
        {guides.map((g) => (
          <button key={g.name} type="button" className="lib-file mp-guide" onClick={() => download(g.name)}>
            <img loading="lazy" decoding="async" src="/assets/lib/pdf.svg" alt="PDF" width={36} height={42} />
            <span className="lib-file__txt"><strong>{pick(g.title)}</strong><small dir="ltr">{g.meta}</small></span>
            <span className="lib-file__dl"><img loading="lazy" decoding="async" src="/assets/lib/download.svg" alt="" width={21} height={21} /></span>
          </button>
        ))}
      </div>
    </section>
  )
}
