import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import { site } from '../../content/site'
import { useSubmit } from '../../ui/useSubmit'
import FormDone from '../../ui/FormDone'
import '../../components/form/Form.css'
import '../guide/GuideForm.css'
import './Services.css'

type L = { ar: string; en: string }
const l = (ar: string, en: string): L => ({ ar, en })

const t = {
  title: l('تابعنا على قناة النشر المفضلة لديك', 'Follow us on your preferred channel'),
  sub: l('للاشتراك في مجموعات واتساب الخاصة بنا، أو متابعتنا على منصات التواصل الاجتماعي.', 'Join our WhatsApp groups or follow us on social media.'),
  members: l('أعضاء المجالس', 'Board members'), membersSub: l('مجموعة واتساب لأعضاء مجالس الإدارة', 'WhatsApp group for board members'),
  secretaries: l('أمناء المجالس', 'Board secretaries'), secretariesSub: l('مجموعة واتساب لأمناء مجالس الإدارة', 'WhatsApp group for board secretaries'),
  notesTitle: l('تنبيهات مهمة', 'Important notes'),
  notes: [
    l('تحتوي المجموعة على منشورات وإعلانات المنصة، وتنشر بشكل دوري وملخص.', 'The group shares the platform’s posts and announcements in a regular, concise format.'),
    l('المجموعة مخصصة للنشر من قبل إدارة المنصة فقط، ولا يمكن للمشتركين التراسل أو النشر فيها.', 'Only the platform team can post in the group; members cannot message or post.'),
    l('يمكنك الانسحاب في أي وقت مباشرة عبر خصائص تطبيق واتساب.', 'You can leave at any time directly from WhatsApp.'),
  ],
  formMembers: l('نموذج انضمام أعضاء المجالس', 'Board members joining form'),
  formSecretaries: l('نموذج انضمام أمناء المجالس', 'Board secretaries joining form'),
  formDesc: l('يرجى طلب الانضمام إلى مجموعة واتساب باستخدام نفس رقم الواتساب المُدخل في هذا النموذج. قد يتم رفض الطلبات الواردة من أرقام أخرى.', 'Please request to join the WhatsApp group from the same number you enter in this form. Requests from other numbers may be declined.'),
  name: l('الاسم', 'Name'), namePh: l('ادخل اسمك', 'Enter your name'),
  phone: l('رقم الجوال (واتساب)', 'Mobile number (WhatsApp)'),
  email: l('البريد الإلكتروني', 'Email'),
  confirm: l('تأكيد العضوية', 'Membership confirmation'),
  confirmMember: l('نعم، عضو مجلس إدارة حالي', 'Yes, I am a current board member'),
  confirmSecretary: l('نعم، أمين مجلس إدارة حالي', 'Yes, I am a current board secretary'),
  entityMember: l('الجهة التي تعمل بها كعضو مجلس إدارة', 'Entity where you serve as a board member'),
  entitySecretary: l('الجهة التي تعمل بها كأمين مجلس إدارة', 'Entity where you serve as board secretary'),
  entityPh: l('ادخل اسم الجهة', 'Enter the entity name'),
  agree1: l('أقر بأن البيانات المُدخلة أعلاه صحيحة وتخصني، وأوافق على استخدامها للتحقق من الأهلية بغرض الانضمام إلى المجموعة الموضحة أعلاه.', 'I confirm the details above are correct and mine, and agree to their use to verify my eligibility to join the group above.'),
  agree2a: l('اطلعت على ', 'I have read the full '), privacy: l('سياسة الخصوصية', 'privacy policy'),
  agree2b: l(' الكاملة، وحدود استخدام بياناتي، وأوافق عليها وعلى شروط ومحددات المجموعة.', ', the limits on using my data, and agree to it and to the group’s terms.'),
  send: l('إرسال الطلب', 'Submit request'),
  review: l('ستتم مراجعة طلبك قريبًا. ستصلك رسالة تأكيد على هاتفك عبر واتساب.', 'Your request will be reviewed soon. You will receive a confirmation on WhatsApp.'),
  confirmErr: l('يرجى تأكيد العضوية والموافقة على الإقرارات', 'Please confirm your membership and accept the declarations'),
  done: l('تم استلام طلب الانضمام', 'Joining request received'),
  again: l('تقديم طلب آخر', 'Submit another request'),
  follow: l('تابعنا أيضاً على', 'Also follow us on'),
}

export default function Channels() {
  const { pick } = useLang()
  const [group, setGroup] = useState<'members' | 'secretaries'>('members')
  const [done, setDone] = useState(false)
  const isMember = group === 'members'
  const { loading, onSubmit } = useSubmit(
    () => { setDone(true); window.scrollTo({ top: 0, behavior: 'smooth' }) },
    (form) => ([...form.querySelectorAll<HTMLInputElement>('input[type=checkbox]')].some((c) => !c.checked) ? pick(t.confirmErr) : null),
  )
  const opts = [
    { id: 'members' as const, title: t.members, sub: t.membersSub, icon: '/assets/mp/user.svg' },
    { id: 'secretaries' as const, title: t.secretaries, sub: t.secretariesSub, icon: '/assets/mp/school.svg' },
  ]
  return (
    <>
      <PageHero title={pick(t.title)}><p className="page-hero__sub">{pick(t.sub)}</p></PageHero>
      <div className="container svc">
        <div className="svc-switch" role="tablist">
          {opts.map((o) => (
            <button key={o.id} type="button" role="tab" aria-selected={group === o.id} className={`svc-switch__opt${group === o.id ? ' is-active' : ''}`} onClick={() => { setGroup(o.id); setDone(false) }}>
              <span className="svc-switch__ico"><img src={o.icon} alt="" width={26} height={26} /></span>
              <span className="svc-switch__txt"><strong>{pick(o.title)}</strong><small>{pick(o.sub)}</small></span>
            </button>
          ))}
        </div>
        <div className="svc-grid">
          {done ? (
            <div className="card svc-done"><FormDone title={pick(t.done)} text={pick(t.review)} onReset={() => setDone(false)} resetLabel={pick(t.again)} /></div>
          ) : (
            <form key={group} className="card svc-form" noValidate onSubmit={onSubmit}>
              <div className="svc-form__head">
                <h2>{pick(isMember ? t.formMembers : t.formSecretaries)}</h2>
                <p className="notice"><img loading="lazy" decoding="async" src="/assets/icon-info.svg" alt="" width={20} height={20} />{pick(t.formDesc)}</p>
              </div>
              <div className="svc-grid2">
                <div className="field"><label className="field__label">{pick(t.name)}<span className="req">*</span></label><input className="input" required placeholder={pick(t.namePh)} autoComplete="name" /></div>
                <div className="field"><label className="field__label">{pick(t.phone)}<span className="req">*</span></label><div className="svc-phone"><span>+966</span><input className="input" type="tel" inputMode="numeric" required pattern="5[0-9]{8}" maxLength={9} placeholder="5XXXXXXXX" autoComplete="tel-national" /></div></div>
                <div className="field"><label className="field__label">{pick(t.email)}</label><input className="input" type="email" placeholder="me@email.com" dir="ltr" autoComplete="email" /></div>
                <div className="field"><label className="field__label">{pick(isMember ? t.entityMember : t.entitySecretary)}</label><input className="input" placeholder={pick(t.entityPh)} autoComplete="organization" /></div>
                <div className="field is-full">
                  <label className="field__label">{pick(t.confirm)}<span className="req">*</span></label>
                  <label className="svc-check"><input type="checkbox" /><span>{pick(isMember ? t.confirmMember : t.confirmSecretary)}</span></label>
                </div>
              </div>
              <label className="agree svc-agree"><input type="checkbox" /><span>{pick(t.agree1)}</span></label>
              <label className="agree svc-agree"><input type="checkbox" /><span>{pick(t.agree2a)}<a href={site.privacy} target="_blank" rel="noopener noreferrer" className="read-more">{pick(t.privacy)}</a>{pick(t.agree2b)}</span></label>
              <button type="submit" className={`btn btn--primary svc-submit${loading ? ' is-loading' : ''}`}>{pick(t.send)}</button>
              <p className="svc-small">{pick(t.review)}</p>
            </form>
          )}
          <aside className="svc-side">
            <section className="card svc-card">
              <h3>{pick(t.notesTitle)}</h3>
              <ul className="svc-notes">{t.notes.map((s, i) => <li key={i}>{pick(s)}</li>)}</ul>
            </section>
            <section className="card svc-card svc-card--accent">
              <h3>{pick(t.follow)}</h3>
              <a className="svc-mail" href={site.social.x} target="_blank" rel="noopener noreferrer"><img src="/assets/icon-x.svg" alt="" width={18} height={17} /><span dir="ltr">@SaudiBoards</span></a>
              <a className="svc-mail" href={site.social.linkedin} target="_blank" rel="noopener noreferrer"><img src="/assets/icon-linkedin.svg" alt="" width={18} height={17} /><span>LinkedIn · Saudi Boards</span></a>
              <Link className="svc-mail" to="/contact"><img src="/assets/icon-mail.svg" alt="" width={18} height={18} /><span dir="ltr">{site.email}</span></Link>
            </section>
          </aside>
        </div>
      </div>
    </>
  )
}
