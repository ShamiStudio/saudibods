import { useRef, useState, type FormEvent } from 'react'
import { useDragScroll } from '../../hooks/useDragScroll'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import NewsCard from '../../components/NewsCard'
import PersonCard from '../../components/PersonCard'
import Pagination from '../../components/Pagination'
import { newsList } from '../../content/news'
import { people } from '../../content/people'
import { libDoc } from '../../content/library'
import { calEvents } from '../../content/calendar'
import { plans } from '../../content/home'
import '../../components/form/Form.css'
import '../auth/Auth.css'
import '../calendar/Calendar.css'
import '../library/Library.css'
import './Account.css'

type L = { ar: string; en: string }
const l = (ar: string, en: string): L => ({ ar, en })

const tabs = [
  { id: 'profile', label: l('البيانات الأساسية', 'Basic data') },
  { id: 'subscription', label: l('الإشتراكات', 'Subscriptions') },
  { id: 'favorites', label: l('المفضلة', 'Favorites') },
  { id: 'tools', label: l('الأدوات والحلول', 'Tools and solutions') },
  { id: 'users', label: l('إدارة المستخدمين', 'User management') },
  { id: 'contact', label: l('تواصل معنا', 'Contact us') },
] as const

const t = {
  data: l('البيانات:', 'Details:'), name: l('الاسم', 'Name'), email: l('البريد الإلكتروني', 'Email'),
  update: l('تحديث البيانات', 'Update details'), changePw: l('تغيير كلمة المرور:', 'Change password:'),
  currentPw: l('كلمة المرور الحالية', 'Current password'), newPw: l('كلمة المرور الجديدة', 'New password'), confirmPw: l('تأكيد كلمة المرور', 'Confirm password'),
  changeBtn: l('تغيير كلمة المرور', 'Change password'),
  current: l('باقة الإشتراك الحالية:', 'Current subscription:'),
  basicDesc: l('استمتع بتجربة أولية مجانية تتيح لك تصفحًا محدودًا وإدارة ملفك الشخصي بسهولة، مع فرصة لاستكشاف الميزات الأساسية قبل الترقية.', 'Enjoy a free starter experience with limited browsing and easy profile management, with a chance to explore the core features before upgrading.'),
  expiry: l('تاريخ الإنتهاء:', 'Expiry date:'), upgrade: l('ترقية الباقة', 'Upgrade plan'),
  expiring: l('نفيدك بأن إشتراكك ينتهي في 10/21 القادم، وندعوك الى تجديد الإشتراك، مقدرين استمرارك معنا', 'Your subscription ends on 10/21. We invite you to renew it, and appreciate you staying with us.'),
  available: l('العدد المتاح', 'Available'), currentCount: l('العدد الحالي', 'Current'), max: l('الحد الأقصى', 'Maximum'),
  username: l('اسم المستخدم', 'User name'), del: l('حذف', 'Delete'), invite: l('وجه الدعوة', 'Send invite'), addUser: l('إضافة مستخدم', 'Add user'),
  contactTitle: l('لمراسلة ادارة الإشتراكات:', 'Contact subscriptions management:'), subject: l('العنوان', 'Subject'), subjectPh: l('ادخل العنوان', 'Enter subject'),
  msg: l('الرسالة', 'Message'), msgPh: l('ادخل الرسالة', 'Enter your message'), send: l('إرسال', 'Send'),
  browse: l('تصفح', 'Browse'),
  news: l('الأخبار', 'News'), guide: l('الدليل', 'Guide'), calendar: l('التقويم', 'Calendar'), library: l('المكتبة', 'Library'),
  toolsDesc: l('الأدوات المتاحة في باقتك الحالية:', 'Tools available in your current plan:'),
  upgradeTitle: l('ترقية الإشتراك', 'Upgrade subscription'), upgradeBtn: l('ترقية الحساب', 'Upgrade account'),
  plan: l('اختار الباقة', 'Choose a plan'), period: l('المدة', 'Duration'), terms: l('الموافقة على الشروط وأحكام الاستخدام .', 'I agree to the terms and conditions of use.'),
}

function Tick({ lg }: { lg?: boolean }) {
  return <span className={`acc-tick${lg ? ' acc-tick--lg' : ''}`}><img loading="lazy" decoding="async" src={lg ? '/assets/acc/tick-lg.svg' : '/assets/mp/tick.svg'} alt="" /></span>
}

function Profile() {
  const { pick } = useLang()
  return (
    <form className="card acc-card" onSubmit={(e) => e.preventDefault()}>
      <h2>{pick(t.data)}</h2>
      <div className="acc-grid3">
        <div className="field"><label className="field__label">{pick(t.name)}<span className="req">*</span></label><input className="input" defaultValue="سالي داود" /></div>
        <div className="field"><label className="field__label">{pick(t.email)}<span className="req">*</span></label><div className="input-wrap"><input className="input" type="email" defaultValue="sally.dawood@gmail.com" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-mail-input.svg" alt="" className="input-icon input-icon--end" style={{ width: 24, height: 24 }} /></div></div>
        <button className="btn btn--primary acc-btn"><img loading="lazy" decoding="async" src="/assets/icon-edit.svg" alt="" width={20} height={20} />{pick(t.update)}</button>
      </div>
      <h2>{pick(t.changePw)}</h2>
      <div className="acc-grid3">
        {[t.currentPw, t.newPw, t.confirmPw].map((x, i) => (
          <div key={i} className="field"><label className="field__label">{pick(x)}<span className="req">*</span></label><div className="input-wrap"><input className="input" type="password" placeholder="••••••••" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-eye.svg" alt="" className="input-icon input-icon--end" /></div></div>
        ))}
      </div>
      <button className="btn btn--primary acc-btn">{pick(t.changeBtn)}</button>
    </form>
  )
}

function Subscription() {
  const { pick } = useLang()
  return (
    <section className="acc-sec">
      <h2 className="acc-title">{pick(t.current)}</h2>
      <div className="card acc-card acc-card--center">
        <h3 className="acc-plan"><img loading="lazy" decoding="async" src="/assets/mp/tick.svg" alt="" className="acc-plan__ico" />{pick(plans.items[0].name)}</h3>
        <p className="acc-desc">{pick(t.basicDesc)}</p>
        <div className="acc-feats">
          {plans.features.slice(0, 2).reverse().map((f, i) => <div key={i} className="acc-feat"><Tick lg /><i /><span>{pick(f)}</span></div>)}
        </div>
        <p className="acc-expiry"><img loading="lazy" decoding="async" src="/assets/mp/bell.svg" alt="" width={16} height={16} />{pick(t.expiry)} <img loading="lazy" decoding="async" src="/assets/icon-clock-outline.svg" alt="" width={16} height={16} className="acc-red" /><b>2025/3/13</b></p>
        <Link to="/subscription/upgrade" className="btn btn--primary acc-btn">{pick(t.upgrade)}</Link>
      </div>
    </section>
  )
}

function Users() {
  const { pick } = useLang()
  const stats = [[t.currentCount, 1], [t.available, 14]] as const
  return (
    <section className="acc-sec">
      <p className="acc-alert"><img loading="lazy" decoding="async" src="/assets/mp/bell.svg" alt="" width={18} height={18} />{pick(t.expiring)}</p>
      <h2 className="acc-title">{pick(t.current)}</h2>
      <div className="acc-stats">
        {stats.map(([k, v], i) => <div key={i} className="acc-stat"><Tick lg /><i /><span>{pick(k)}</span><i /><b>{v}</b></div>)}
        <div className="acc-stat acc-stat--full"><Tick lg /><i /><span>{pick(t.max)}</span><i /><b>15</b></div>
      </div>
      <form className="acc-users" onSubmit={(e) => e.preventDefault()}>
        <div className="acc-users__fields">
          <div className="field"><label className="field__label">{pick(t.username)}<span className="req">*</span></label><input className="input" defaultValue="سالي داود" /></div>
          <div className="field"><label className="field__label">{pick(t.email)}<span className="req">*</span></label><div className="input-wrap"><input className="input" type="email" defaultValue="sally.dawood@gmail.com" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-mail-input.svg" alt="" className="input-icon input-icon--end" style={{ width: 24, height: 24 }} /></div></div>
        </div>
        <div className="acc-users__actions">
          <div className="acc-users__row">
            <button type="button" className="acc-soft">{pick(t.invite)}<img loading="lazy" decoding="async" src="/assets/acc/export.svg" alt="" width={20} height={20} /></button>
            <button type="button" className="acc-soft acc-soft--danger">{pick(t.del)}<img loading="lazy" decoding="async" src="/assets/acc/trash.svg" alt="" width={20} height={20} /></button>
          </div>
          <button className="btn btn--primary acc-add">{pick(t.addUser)}</button>
        </div>
      </form>
    </section>
  )
}

function ContactAdmin() {
  const { pick } = useLang()
  const [sent, setSent] = useState(false)
  return (
    <section className="acc-sec">
      <h2 className="acc-title">{pick(t.contactTitle)}</h2>
      <form className="auth-card acc-contact" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
        <div className="field"><label className="field__label">{pick(t.subject)}</label><input className="input" placeholder={pick(t.subjectPh)} /></div>
        <div className="field"><label className="field__label">{pick(t.msg)}</label><textarea className="input" rows={4} placeholder={pick(t.msgPh)} /></div>
        <button className="btn btn--primary auth-submit">{pick(t.send)}</button>
        {sent && <p className="contact-ok" role="status">✓</p>}
      </form>
    </section>
  )
}

function FavHead({ title, to }: { title: L; to: string }) {
  const { pick } = useLang()
  return (
    <div className="acc-fav__head">
      <h2>{pick(title)}</h2>
      <Link to={to} className="btn btn--ghost acc-browse">{pick(t.browse)}<img loading="lazy" decoding="async" src="/assets/icon-arrow-left-linear.svg" alt="" width={16} height={16} className="flip-ltr" /></Link>
    </div>
  )
}

function Favorites() {
  const { pick } = useLang()
  const [p, setP] = useState(1)
  const e = calEvents[0]
  return (
    <section className="acc-fav">
      <FavHead title={t.news} to="/news" />
      <div className="acc-fav__grid3">{newsList.slice(0, 3).map((n) => <NewsCard key={n.id} item={n} />)}</div>
      <Pagination page={p} pages={3} onChange={setP} />
      <FavHead title={t.guide} to="/guide" />
      <div className="acc-fav__grid4">{people.map((x) => <PersonCard key={x.id} p={x} />)}</div>
      <Pagination page={p} pages={3} onChange={setP} />
      <FavHead title={t.calendar} to="/calendar" />
      <article className="card cal-item">
        <div className="cal-item__date"><strong>{e.day}</strong><span>{pick(e.month)}</span></div>
        <div className="cal-item__top"><img loading="lazy" decoding="async" className="cal-item__logo" src={e.logo} alt="" /><div className="cal-item__head"><h2>{pick(e.title)}</h2></div></div>
        <p className="cal-item__desc">{pick(e.desc)}</p>
      </article>
      <Pagination page={p} pages={3} onChange={setP} />
      <FavHead title={t.library} to="/library" />
      <div className="lib-docs acc-fav__lib">
        {[0, 1].map((i) => (
          <article key={i} className="card lib-doc">
            <div className="lib-doc__head"><img loading="lazy" decoding="async" src="/assets/lib/book.svg" alt="" width={56} height={56} /><h3>{pick(libDoc.title)}</h3></div>
            <p className="justify">{pick(libDoc.excerpt)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ToolsTab() {
  const { pick } = useLang()
  const items = [
    { icon: '/assets/tools/recall.svg', title: l('المساعد الذكي', 'Smart assistant'), to: '/tools' },
    { icon: '/assets/tools/school.svg', title: l('الأمين الذكي', 'Smart secretary'), to: '/tools' },
    { icon: '/assets/tools/user.svg', title: l('بوابة العضوية', 'Membership portal'), to: '/membership' },
  ]
  return (
    <section className="acc-sec">
      <h2 className="acc-title">{pick(t.toolsDesc)}</h2>
      <div className="acc-tools">
        {items.map((x, i) => (
          <Link key={i} to={x.to} className="card acc-tool"><span className="icon-chip icon-chip--lg"><img loading="lazy" decoding="async" src={x.icon} alt="" /></span><h3>{pick(x.title)}</h3></Link>
        ))}
      </div>
    </section>
  )
}

export default function Account() {
  const { pick } = useLang()
  const [params, setParams] = useSearchParams()
  const tab = (params.get('tab') as (typeof tabs)[number]['id']) || 'subscription'
  const tabsRef = useRef<HTMLDivElement>(null)
  useDragScroll(tabsRef)
  const set = (id: string) => { params.set('tab', id); setParams(params, { replace: true }) }
  return (
    <>
      <div className="acc-tabs">
        <div className="container acc-tabs__inner drag-scroll" role="tablist" ref={tabsRef}>
          {tabs.map((x) => (
            <button key={x.id} role="tab" aria-selected={tab === x.id} className={`mp-tab acc-tab${tab === x.id ? ' is-active' : ''}`} onClick={() => set(x.id)}>{pick(x.label)}</button>
          ))}
        </div>
      </div>
      <div className="container acc-body">
        {tab === 'profile' && <Profile />}
        {tab === 'subscription' && <Subscription />}
        {tab === 'favorites' && <Favorites />}
        {tab === 'tools' && <ToolsTab />}
        {tab === 'users' && <Users />}
        {tab === 'contact' && <ContactAdmin />}
      </div>
    </>
  )
}

export function Upgrade() {
  const { pick } = useLang()
  const nav = useNavigate()
  const [plan, setPlan] = useState('')
  const [yearly, setYearly] = useState('')
  const [agree, setAgree] = useState(true)
  const p = plans.items.find((x) => x.id === plan)
  const price = p ? (p.free ? pick(p.free) : (yearly === '12' ? p.price12 : p.price6)?.toLocaleString('en-US')) : ''
  const ready = !!plan && !!yearly && agree
  const submit = (e: FormEvent) => { e.preventDefault(); if (ready) nav('/account?tab=subscription') }
  return (
    <div className="container auth-wrap" style={{ paddingTop: 32 }}>
      <section className="auth">
        <div className="logo-deco" aria-hidden><img loading="lazy" decoding="async" src="/assets/auth-pattern.svg" alt="" /><img loading="lazy" decoding="async" src="/assets/auth-pattern.svg" alt="" /></div>
        <h1>{pick(t.upgradeTitle)}</h1>
        <form className="auth-card" onSubmit={submit}>
          <div className="auth-row">
            <div className="field"><label className="field__label">{pick(t.plan)}<span className="req">*</span></label>
              <div className="input-wrap"><select className="input" value={plan} onChange={(e) => setPlan(e.target.value)}><option value="" disabled>{pick(t.plan)}</option>{plans.items.map((x) => <option key={x.id} value={x.id}>{pick(x.name)}</option>)}</select><img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" className="input-icon input-icon--end" /></div>
            </div>
            <div className="field"><label className="field__label">{pick(t.period)}<span className="req">*</span></label>
              <div className="input-wrap"><select className="input" value={yearly} onChange={(e) => setYearly(e.target.value)}><option value="" disabled>{pick(t.period)}</option><option value="6">{pick(plans.m6)}</option><option value="12">{pick(plans.m12)}</option></select><img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" className="input-icon input-icon--end" /></div>
            </div>
          </div>
          {p && <div className="price-ticket"><span>{price}</span>{!p.free && <img loading="lazy" decoding="async" src="/assets/riyal-white.svg" alt="" className="riyal" />}</div>}
          <label className="auth-check"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />{pick(t.terms)}</label>
          <button type="submit" className="btn btn--primary auth-submit" disabled={!ready}>{pick(t.upgradeBtn)}</button>
        </form>
      </section>
    </div>
  )
}
