import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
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
  title: l('سجّل اهتمامك المسبق بخدماتنا الاستشارية', 'Register your interest in our advisory services'),
  sub: l('نستعد لإطلاق خدماتنا الاستشارية لدعم مجالس الإدارة في الشركات والجهات السعودية. سجّل اهتمامك الآن، وسنتواصل معك فور إطلاق الخدمات.', 'We are preparing to launch advisory services that support boards in Saudi companies and entities. Register your interest now and we will contact you as soon as they launch.'),
  orgTab: l('خدمات الشركات والجهات', 'Services for companies and entities'),
  orgTabSub: l('لمجالس الإدارة ولجانها وأمانتها', 'For boards, their committees and secretariats'),
  orgCount: l('6 خدمات', '6 services'),
  indTab: l('خدمات أعضاء مجالس الإدارة أو المرشحين لها', 'Services for board members and candidates'),
  indTabSub: l('للمرشحين لعضوية المجالس بصفة مستقلة', 'For independent board candidates'),
  indCount: l('خدمة واحدة', '1 service'),
  free: l('تسجيل مجاني وغير ملزم', 'Free, no-obligation registration'),
  orgFormTitle: l('نموذج تسجيل الاهتمام', 'Interest registration form'),
  orgFormDesc: l('اختر الخدمات التي تحتاجها جهتك، وسيتواصل معك فريقنا لفهم الاحتياج وتقديم عرض مخصص.', 'Choose the services your organisation needs and our team will contact you to understand your needs and prepare a tailored proposal.'),
  servicesStep: l('الخدمات التي تهمك', 'Services you are interested in'),
  servicesHint: l('اختر خدمة واحدة أو أكثر', 'Choose one or more services'),
  noneSelected: l('لم يتم اختيار أي خدمة', 'No service selected'),
  selected: l('عدد الخدمات المختارة:', 'Services selected:'),
  contactStep: l('بيانات التواصل', 'Contact details'),
  name: l('الاسم', 'Name'), namePh: l('ادخل اسمك', 'Enter your name'),
  org: l('الشركة أو الجهة', 'Company or entity'), orgPh: l('ادخل اسم الجهة', 'Enter the entity name'),
  mobile: l('رقم الجوال', 'Mobile number'), optional: l('(اختياري)', '(optional)'),
  email: l('البريد الإلكتروني', 'Email'),
  msg: l('رسالتك', 'Your message'), msgPh: l('اكتب تفاصيل احتياجك', 'Describe what you need'),
  orgAgree: l('أقر بأن البيانات المُدخلة أعلاه صحيحة، وأوافق على استخدامها للتواصل معي بشأن الخدمات الاستشارية المختارة، وفق نظام حماية البيانات الشخصية وسياسة الخصوصية.', 'I confirm the details above are correct and agree to their use to contact me about the selected advisory services, in line with the Personal Data Protection Law and the privacy policy.'),
  send: l('إرسال الطلب', 'Submit request'),
  interestNote: l('تقديم الطلب مجرد إبداء اهتمام، ولا يترتب عليه أي التزام، وسنتواصل معكم لفهم احتياجكم.', 'Submitting is only an expression of interest with no obligation. We will contact you to understand your needs.'),
  indFormTitle: l('نموذج طلب الانضمام', 'Joining request form'),
  indFormLead: l('التسجيل في قاعدة المرشحين للعضويات المستقلة في مجالس الإدارة', 'Join the database of independent board candidates'),
  indFormDesc: l('انضم لقاعدة "مجالس سعودية" للمرشحين لعضوية مجالس الإدارة في الشركات، ونرشح منها لعملائنا من الشركات وفقاً لاحتياجاتها.', 'Join the Saudi Boards candidate database. We nominate candidates from it to our client companies according to their needs.'),
  basicStep: l('البيانات الأساسية', 'Basic details'),
  fullName: l('الاسم الكامل', 'Full name'), fullNamePh: l('ادخل الاسم الكامل', 'Enter your full name'),
  city: l('مدينة الإقامة', 'City of residence'), cityPh: l('مثال: الرياض', 'e.g. Riyadh'),
  linkedin: l('رابط حسابك في لينكدإن', 'Your LinkedIn profile URL'),
  workStep: l('الخبرة المهنية', 'Professional experience'),
  position: l('المنصب الحالي أو الأخير', 'Current or most recent position'), positionPh: l('مثال: الرئيس التنفيذي', 'e.g. Chief Executive Officer'),
  employer: l('جهة العمل', 'Employer'), employerPh: l('ادخل جهة العمل', 'Enter your employer'),
  boardStep: l('الخبرة في مجالس الإدارة', 'Board experience'),
  boardQ: l('هل سبق لك عضوية مجلس إدارة؟', 'Have you served on a board before?'),
  boardOpts: [l('لا، ستكون الأولى', 'No, this would be my first'), l('نعم، عضو حالياً', 'Yes, currently a member'), l('نعم، عضو سابق', 'Yes, a former member')],
  cvStep: l('السيرة الذاتية', 'CV'),
  cvAttach: l('أرفق سيرتك الذاتية', 'Attach your CV'),
  cvHint: l('ملف PDF أو DOCX، بحجم لا يزيد على 5 ميغابايت', 'PDF or DOCX file, up to 5 MB'),
  cvBig: l('حجم الملف أكبر من 5 ميغابايت', 'The file is larger than 5 MB'),
  cvMissing: l('يرجى إرفاق السيرة الذاتية', 'Please attach your CV'),
  bio: l('نبذة مختصرة عن إضافتك لمجلس الإدارة', 'A short note on what you would add to a board'),
  of: l('من', 'of'), chars: l('حرف', 'characters'),
  indAgree: [
    l('أقر بأن البيانات المُدخلة صحيحة وتخصني، وأتعهد بتحديثها عند تغيّرها.', 'I confirm the details are correct and mine, and I will update them if they change.'),
    l('أوافق على حفظ بياناتي في قاعدة المرشحين لدى مجالس سعودية، وعلى التواصل معي بشأن فرص العضوية، على ألا يُعرض ملفي على أي جهة إلا بعد موافقتي، وفق نظام حماية البيانات الشخصية وسياسة الخصوصية.', 'I agree to my details being kept in the Saudi Boards candidate database and to being contacted about board opportunities. My profile will not be shared with any entity without my approval, in line with the Personal Data Protection Law and the privacy policy.'),
    l('أقر بأن هذا الطلب لا يعني الالتزام بعرض فرص الترشيح لي، وأن ذلك خاضع لتوفر الفرص وتقدير القائمين على العمل والشركات الراغبة.', 'I understand this request does not guarantee nomination opportunities, which depend on availability and the judgement of the team and the companies.'),
  ],
  indSend: l('إرسال طلب الانضمام', 'Submit joining request'),
  indNote: l('قد تصلك رسالة تأكيد استلام الطلب، وسنتواصل معك في حال توفرت الفرصة المناسبة.', 'You may receive a confirmation message. We will contact you when a suitable opportunity is available.'),
  agreeAll: l('يرجى الموافقة على جميع الإقرارات', 'Please accept all declarations'),
  pickService: l('يرجى اختيار خدمة واحدة على الأقل', 'Please choose at least one service'),
  pickBoard: l('يرجى تحديد خبرتك في مجالس الإدارة', 'Please choose your board experience'),
  next: l('ماذا بعد التسجيل؟', 'What happens next?'),
  orgNext: [l('يصل طلبك مباشرة إلى فريق الخدمات الاستشارية.', 'Your request goes straight to the advisory team.'), l('نتواصل معك لفهم احتياجك بشكل تفصيلي.', 'We contact you to understand your needs in detail.'), l('نقدّم لك عرضاً مخصصاً يتضمن نطاق العمل والجدول الزمني.', 'We send a tailored proposal with the scope of work and timeline.')],
  indNext: [l('يراجع فريقنا ملفك ويصنّفه بحسب خبرتك.', 'Our team reviews your profile and classifies it by experience.'), l('عند احتياج مجلس يناسب ملفك، نتواصل معك لعرض الفرصة.', 'When a board needs a profile like yours, we contact you with the opportunity.'), l('بعد موافقتك، نقدّم ملفك إلى لجنة الترشيحات في الجهة.', 'With your approval, we present your profile to the entity’s nomination committee.')],
  notes: l('ملاحظات مهمة', 'Important notes'),
  orgNotes: [l('تقديم الطلب مجرد إبداء اهتمام، ولا يترتب عليه أي التزام.', 'Submitting is only an expression of interest with no obligation.'), l('تُستخدم بياناتك للتواصل معك بشأن الخدمات المختارة فقط، ولا تُشارك مع أي طرف ثالث.', 'Your details are only used to contact you about the selected services and are never shared with third parties.')],
  indNotes: [l('تقديم الطلب مجرد إبداء اهتمام، ولا يترتب عليه أي التزام.', 'Submitting is only an expression of interest with no obligation.'), l('قرار الترشيح والتعيين للجهة وجمعيتها العامة وحدها.', 'Nomination and appointment decisions rest solely with the entity and its general assembly.'), l('بياناتك لا تُشارك مع أي جهة دون موافقتك.', 'Your details are never shared with any entity without your approval.')],
  ask: l('لديك استفسار؟', 'Have a question?'),
  askText: l('يسعدنا تواصلك مع فريق الخدمات الاستشارية مباشرة.', 'Feel free to contact the advisory team directly.'),
  doneOrg: l('تم تسجيل اهتمامك بنجاح', 'Your interest has been registered'),
  doneOrgText: l('سيتواصل معك فريق الخدمات الاستشارية قريباً لفهم احتياجك وتقديم عرض مخصص.', 'The advisory team will contact you soon to understand your needs and prepare a tailored proposal.'),
  doneInd: l('تم استلام طلب انضمامك', 'Your joining request was received'),
  doneIndText: l('سيراجع فريقنا ملفك، وسنتواصل معك عند توفر فرصة مناسبة.', 'Our team will review your profile and contact you when a suitable opportunity arises.'),
  again: l('تقديم طلب آخر', 'Submit another request'),
}

const services = [
  l('إعداد وتطوير سياسة مكافآت أعضاء مجالس الإدارة واللجان المنبثقة عنها والإدارة التنفيذية', 'Preparing and developing the remuneration policy for board members, board committees and executive management'),
  l('إعداد وتطوير اللوائح والسياسات الخاصة بمجالس الإدارة واللجان المنبثقة عنها', 'Preparing and developing charters and policies for boards and their committees'),
  l('إعداد وتطوير نموذج ومصفوفة تفويض الصلاحيات', 'Preparing and developing the delegation of authority model and matrix'),
  l('إعداد تقرير مجلس الإدارة السنوي', 'Preparing the annual board report'),
  l('استقطاب الأعضاء المستقلين لمجالس الإدارة', 'Recruiting independent board members'),
  l('عقد دورات تدريبية متخصصة لأعضاء مجالس الإدارة', 'Delivering specialised training for board members'),
]

function Req() { return <span className="req">*</span> }

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="svc-step">
      <h3 className="svc-step__title"><span>{n}</span>{title}</h3>
      {children}
    </div>
  )
}

function OrgForm({ onDone }: { onDone: () => void }) {
  const { pick } = useLang()
  const [picked, setPicked] = useState<number[]>([])
  const [bad, setBad] = useState(false)
  const { loading, onSubmit } = useSubmit(onDone, (form) => {
    if (!picked.length) { setBad(true); form.querySelector<HTMLInputElement>('.svc-checks input')?.focus(); return pick(t.pickService) }
    if (!(form.elements.namedItem('agree') as HTMLInputElement).checked) return pick(t.agreeAll)
    return null
  })
  const toggle = (i: number) => { setBad(false); setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i])) }
  return (
    <form className="card svc-form" noValidate onSubmit={onSubmit}>
      <div className="svc-form__head">
        <span className="svc-free">{pick(t.free)}</span>
        <h2>{pick(t.orgFormTitle)}</h2>
        <p>{pick(t.orgFormDesc)}</p>
      </div>
      <Step n="01" title={pick(t.servicesStep)}>
        <p className="svc-hint">{pick(t.servicesHint)}</p>
        <div className={`svc-checks${bad ? ' is-invalid' : ''}`}>
          {services.map((s, i) => (
            <label key={i} className="svc-check"><input type="checkbox" checked={picked.includes(i)} onChange={() => toggle(i)} /><span>{pick(s)}</span></label>
          ))}
        </div>
        <span className="svc-count" aria-live="polite">{picked.length ? `${pick(t.selected)} ${picked.length}` : pick(t.noneSelected)}</span>
      </Step>
      <Step n="02" title={pick(t.contactStep)}>
        <div className="svc-grid2">
          <div className="field"><label className="field__label">{pick(t.name)}<Req /></label><input className="input" required placeholder={pick(t.namePh)} autoComplete="name" /></div>
          <div className="field"><label className="field__label">{pick(t.org)}<Req /></label><input className="input" required placeholder={pick(t.orgPh)} autoComplete="organization" /></div>
          <div className="field"><label className="field__label">{pick(t.mobile)} <span className="svc-small">{pick(t.optional)}</span></label><div className="svc-phone"><span>+966</span><input className="input" type="tel" inputMode="numeric" pattern="5[0-9]{8}" maxLength={9} placeholder="5XXXXXXXX" autoComplete="tel-national" /></div></div>
          <div className="field"><label className="field__label">{pick(t.email)}<Req /></label><input className="input" type="email" required placeholder="me@email.com" dir="ltr" autoComplete="email" /></div>
          <div className="field is-full"><label className="field__label">{pick(t.msg)} <span className="svc-small">{pick(t.optional)}</span></label><textarea className="input" rows={4} placeholder={pick(t.msgPh)} /></div>
        </div>
      </Step>
      <label className="agree svc-agree"><input type="checkbox" name="agree" /><span>{pick(t.orgAgree)}</span></label>
      <button type="submit" className={`btn btn--primary svc-submit${loading ? ' is-loading' : ''}`}>{pick(t.send)}</button>
      <p className="svc-small">{pick(t.interestNote)}</p>
    </form>
  )
}

function IndividualForm({ onDone }: { onDone: () => void }) {
  const { pick } = useLang()
  const [board, setBoard] = useState<number | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [bio, setBio] = useState('')
  const { loading, onSubmit } = useSubmit(onDone, (form) => {
    if (board === null) return pick(t.pickBoard)
    if (!file) return pick(t.cvMissing)
    if (file.size > 5 * 1024 * 1024) return pick(t.cvBig)
    const agrees = form.querySelectorAll<HTMLInputElement>('input[name=agree]')
    if ([...agrees].some((a) => !a.checked)) return pick(t.agreeAll)
    return null
  })
  return (
    <form className="card svc-form" noValidate onSubmit={onSubmit}>
      <div className="svc-form__head">
        <span className="svc-free">{pick(t.free)}</span>
        <h2>{pick(t.indFormTitle)}</h2>
        <p><strong>{pick(t.indFormLead)}</strong></p>
        <p>{pick(t.indFormDesc)}</p>
      </div>
      <Step n="01" title={pick(t.basicStep)}>
        <div className="svc-grid2">
          <div className="field"><label className="field__label">{pick(t.fullName)}<Req /></label><input className="input" required placeholder={pick(t.fullNamePh)} autoComplete="name" /></div>
          <div className="field"><label className="field__label">{pick(t.city)}<Req /></label><input className="input" required placeholder={pick(t.cityPh)} autoComplete="address-level2" /></div>
          <div className="field"><label className="field__label">{pick(t.mobile)}<Req /></label><div className="svc-phone"><span>+966</span><input className="input" type="tel" inputMode="numeric" required pattern="5[0-9]{8}" maxLength={9} placeholder="5XXXXXXXX" autoComplete="tel-national" /></div></div>
          <div className="field"><label className="field__label">{pick(t.email)}<Req /></label><input className="input" type="email" required placeholder="me@email.com" dir="ltr" autoComplete="email" /></div>
          <div className="field is-full"><label className="field__label">{pick(t.linkedin)}</label><input className="input" type="url" placeholder="https://www.linkedin.com/in/..." dir="ltr" /></div>
        </div>
      </Step>
      <Step n="02" title={pick(t.workStep)}>
        <div className="svc-grid2">
          <div className="field"><label className="field__label">{pick(t.position)}<Req /></label><input className="input" required placeholder={pick(t.positionPh)} autoComplete="organization-title" /></div>
          <div className="field"><label className="field__label">{pick(t.employer)}<Req /></label><input className="input" required placeholder={pick(t.employerPh)} autoComplete="organization" /></div>
        </div>
      </Step>
      <Step n="03" title={pick(t.boardStep)}>
        <p className="svc-hint">{pick(t.boardQ)}<Req /></p>
        <div className="svc-radios" role="radiogroup">
          {t.boardOpts.map((o, i) => (
            <label key={i} className="svc-check"><input type="radio" name="board" checked={board === i} onChange={() => setBoard(i)} /><span>{pick(o)}</span></label>
          ))}
        </div>
      </Step>
      <Step n="04" title={pick(t.cvStep)}>
        <div className="field">
          <label className="field__label">{pick(t.cvAttach)}<Req /></label>
          <label className="input-wrap input-file">
            <input type="file" accept=".pdf,.doc,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            <img loading="lazy" decoding="async" src="/assets/icon-paperclip.svg" alt="" className="input-icon input-icon--start" />
            <span className="input input--fake" dir="auto">{file ? file.name : pick(t.cvHint)}</span>
          </label>
        </div>
        <div className="field">
          <label className="field__label">{pick(t.bio)} <span className="svc-small">{pick(t.optional)}</span></label>
          <textarea className="input" rows={4} maxLength={800} value={bio} onChange={(e) => setBio(e.target.value)} />
          <span className="svc-count">{bio.length} {pick(t.of)} 800 {pick(t.chars)}</span>
        </div>
      </Step>
      {t.indAgree.map((a, i) => <label key={i} className="agree svc-agree"><input type="checkbox" name="agree" /><span>{pick(a)}</span></label>)}
      <button type="submit" className={`btn btn--primary svc-submit${loading ? ' is-loading' : ''}`}>{pick(t.indSend)}</button>
      <p className="svc-small">{pick(t.indNote)}</p>
    </form>
  )
}

export function SideInfo({ steps, notes }: { steps?: L[]; notes: L[] }) {
  const { pick } = useLang()
  return (
    <aside className="svc-side">
      {steps && (
        <section className="card svc-card">
          <h3>{pick(t.next)}</h3>
          <ol className="svc-steps">{steps.map((s, i) => <li key={i}>{pick(s)}</li>)}</ol>
        </section>
      )}
      <section className="card svc-card">
        <h3>{pick(t.notes)}</h3>
        <ul className="svc-notes">{notes.map((s, i) => <li key={i}>{pick(s)}</li>)}</ul>
      </section>
      <section className="card svc-card svc-card--accent">
        <h3>{pick(t.ask)}</h3>
        <p>{pick(t.askText)}</p>
        <a className="svc-mail" href={`mailto:${site.advisoryEmail}`}><img src="/assets/icon-mail.svg" alt="" width={18} height={18} /><span dir="ltr">{site.advisoryEmail}</span></a>
      </section>
    </aside>
  )
}

export default function Advisory() {
  const { pick } = useLang()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'individual' ? 'individual' : 'org'
  const [done, setDone] = useState<null | 'org' | 'individual'>(null)
  const setTab = (v: 'org' | 'individual') => { setDone(null); setParams(v === 'org' ? {} : { tab: v }, { replace: true }) }
  const finish = (v: 'org' | 'individual') => () => { setDone(v); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const opts = [
    { id: 'org' as const, icon: '/assets/icon-briefcase.svg', title: t.orgTab, sub: t.orgTabSub, count: t.orgCount },
    { id: 'individual' as const, icon: '/assets/mp/user.svg', title: t.indTab, sub: t.indTabSub, count: t.indCount },
  ]
  return (
    <>
      <PageHero title={pick(t.title)}><p className="page-hero__sub">{pick(t.sub)}</p></PageHero>
      <div className="container svc">
        <div className="svc-switch" role="tablist">
          {opts.map((o) => (
            <button key={o.id} type="button" role="tab" aria-selected={tab === o.id} className={`svc-switch__opt${tab === o.id ? ' is-active' : ''}`} onClick={() => setTab(o.id)}>
              <span className="svc-switch__ico"><img src={o.icon} alt="" width={26} height={26} /></span>
              <span className="svc-switch__txt"><strong>{pick(o.title)}</strong><small>{pick(o.sub)}</small></span>
              <span className="svc-switch__count">{pick(o.count)}</span>
            </button>
          ))}
        </div>
        <div className="svc-grid">
          {done === tab ? (
            <div className="card svc-done">
              <FormDone title={pick(tab === 'org' ? t.doneOrg : t.doneInd)} text={pick(tab === 'org' ? t.doneOrgText : t.doneIndText)} onReset={() => setDone(null)} resetLabel={pick(t.again)} />
            </div>
          ) : tab === 'org' ? <OrgForm onDone={finish('org')} /> : <IndividualForm onDone={finish('individual')} />}
          <SideInfo steps={tab === 'org' ? t.orgNext : t.indNext} notes={tab === 'org' ? t.orgNotes : t.indNotes} />
        </div>
      </div>
    </>
  )
}
