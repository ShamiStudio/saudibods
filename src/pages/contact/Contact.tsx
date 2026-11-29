import { useState } from 'react'
import { useSubmit } from '../../ui/useSubmit'
import FormDone from '../../ui/FormDone'
import { useLang } from '../../i18n/LanguageContext'
import '../../components/form/Form.css'
import '../auth/Auth.css'
import './Contact.css'

const t = {
  title: { ar: 'تواصل معنا', en: 'Contact us' },
  name: { ar: 'الاسم', en: 'Name' }, namePh: { ar: 'ادخل اسمك', en: 'Enter your name' },
  email: { ar: 'البريد الإلكتروني', en: 'Email' },
  subject: { ar: 'العنوان', en: 'Subject' }, subjectPh: { ar: 'ادخل العنوان', en: 'Enter subject' },
  msg: { ar: 'الرسالة', en: 'Message' }, msgPh: { ar: 'ادخل الرسالة', en: 'Enter your message' },
  send: { ar: 'إرسال', en: 'Send' }, done: { ar: 'شكراً لتواصلك معنا', en: 'Thanks for reaching out' }, sent: { ar: 'تم إرسال رسالتك، سنتواصل معك قريباً.', en: 'Your message has been sent. We will get back to you soon.' },
}

export default function Contact() {
  const { pick } = useLang()
  const [sent, setSent] = useState(false)
  const { loading, onSubmit } = useSubmit(() => setSent(true))
  return (
    <div className="container auth-wrap contact-wrap">
      <section className="auth">
        <div className="logo-deco" aria-hidden>
          <img loading="lazy" decoding="async" src="/assets/auth-pattern.svg" alt="" />
          <img loading="lazy" decoding="async" src="/assets/auth-pattern.svg" alt="" />
        </div>
        <h1 className="contact-title">{pick(t.title)}</h1>
        {sent ? <div className="auth-card"><FormDone title={pick(t.done)} text={pick(t.sent)} onReset={() => setSent(false)} /></div> : (
        <form className="auth-card" noValidate onSubmit={onSubmit}>
          <div className="auth-row">
            <div className="field">
              <label className="field__label">{pick(t.email)}<span className="req">*</span></label>
              <div className="input-wrap"><input className="input" type="email" required placeholder="me@email.com" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-mail-input.svg" alt="" className="input-icon input-icon--end" style={{ width: 24, height: 24 }} /></div>
            </div>
            <div className="field">
              <label className="field__label">{pick(t.name)}<span className="req">*</span></label>
              <input className="input" required placeholder={pick(t.namePh)} />
            </div>
          </div>
          <div className="field">
            <label className="field__label">{pick(t.subject)}</label>
            <input className="input" placeholder={pick(t.subjectPh)} />
          </div>
          <div className="field">
            <label className="field__label">{pick(t.msg)}</label>
            <textarea className="input contact-msg" rows={3} placeholder={pick(t.msgPh)} />
          </div>
          <button type="submit" className={`btn btn--primary auth-submit${loading ? ' is-loading' : ''}`}>{pick(t.send)}</button>
        </form>
        )}
      </section>
    </div>
  )
}
