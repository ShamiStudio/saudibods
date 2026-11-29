import { useState } from 'react'
import { useSubmit } from '../ui/useSubmit'
import FormDone from '../ui/FormDone'
import { useLang } from '../i18n/LanguageContext'
import './form/Form.css'
import './InquirySection.css'

const t = {
  title: { ar: 'هل لديك إستفسارات اخرى؟', en: 'Do you have other questions?' },
  desc: { ar: 'مجالس سعودية منصة تجمع الخبراء وصنّاع القرار للحوار وتبادل المعرفة، بهدف تعزيز الحوكمة واتخاذ قرارات مؤثرة.', en: 'Saudi Councils brings together experts and decision-makers for dialogue and knowledge exchange, to strengthen governance and drive impactful decisions.' },
  first: { ar: 'الاسم الاول', en: 'First name' }, firstPh: { ar: 'ادخل الاسم الاول', en: 'Enter first name' },
  last: { ar: 'الاسم الاخير', en: 'Last name' }, lastPh: { ar: 'ادخل الاسم الاخير', en: 'Enter last name' },
  email: { ar: 'البريد الإلكتروني', en: 'Email' },
  msg: { ar: 'الرسالة', en: 'Message' }, optional: { ar: '(اختياري)', en: '(optional)' }, msgPh: { ar: 'ادخل رسالتك', en: 'Enter your message' },
  send: { ar: 'إرسال', en: 'Send' }, done: { ar: 'شكراً لتواصلك معنا', en: 'Thanks for reaching out' }, sent: { ar: 'تم إرسال رسالتك، شكراً لك.', en: 'Your message has been sent. Thank you.' },
}

export default function InquirySection({ title, desc }: { title?: { ar: string; en: string }; desc?: { ar: string; en: string } }) {
  const { pick } = useLang()
  const [sent, setSent] = useState(false)
  const { loading, onSubmit } = useSubmit(() => setSent(true))
  return (
    <section className="inquiry">
      <img loading="lazy" decoding="async" className="inquiry__deco" src="/assets/inquiry-pattern.svg" alt="" aria-hidden />
      <div className="container inquiry__inner">
        <div className="inquiry__text">
          <h2>{pick(title ?? t.title)}</h2>
          <p>{pick(desc ?? t.desc)}</p>
        </div>
        {sent ? <div className="inquiry__form inquiry__form--done"><FormDone title={pick(t.done)} text={pick(t.sent)} onReset={() => setSent(false)} /></div> : (
        <form className="inquiry__form" noValidate onSubmit={onSubmit}>
          <div className="inquiry__row">
            <div className="field"><label className="field__label">{pick(t.first)}<span className="req">*</span></label><input required className="input" placeholder={pick(t.firstPh)} /></div>
            <div className="field"><label className="field__label">{pick(t.last)}<span className="req">*</span></label><input required className="input" placeholder={pick(t.lastPh)} /></div>
          </div>
          <div className="field">
            <label className="field__label">{pick(t.email)}<span className="req">*</span></label>
            <div className="input-wrap"><input required type="email" className="input" placeholder="me@email.com" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-mail-input.svg" alt="" className="input-icon input-icon--end" style={{ width: 24, height: 24 }} /></div>
          </div>
          <div className="field">
            <label className="field__label">{pick(t.msg)} <span className="inquiry__opt">{pick(t.optional)}</span></label>
            <textarea className="input" rows={5} placeholder={pick(t.msgPh)} />
          </div>
          <button type="submit" className={`btn btn--primary inquiry__send${loading ? ' is-loading' : ''}`}>{pick(t.send)}</button>
        </form>
        )}
      </div>
    </section>
  )
}
