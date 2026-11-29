import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { FormSectionBlock } from '../../components/form/Form'
import { formText, guideForm } from '../../content/guide'
import { useSubmit } from '../../ui/useSubmit'
import FormDone from '../../ui/FormDone'
import './GuideForm.css'

export default function GuideForm() {
  const { pick, lang } = useLang()
  const [agree, setAgree] = useState(false)
  const [sent, setSent] = useState(false)
  const { loading, onSubmit } = useSubmit(() => {
    setSent(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
  if (sent) {
    return (
      <div className="container guide-form guide-form--done">
        <FormDone
          title={lang === 'ar' ? 'تم استلام طلبك بنجاح' : 'Your request has been received'}
          text={lang === 'ar' ? 'سيقوم فريق المنصة بمراجعة بياناتك وإشعارك عبر البريد الإلكتروني عند اعتماد إدراجك في الدليل.' : 'Our team will review your details and email you once your listing in the guide is approved.'}
        />
        <Link to="/guide" className="btn btn--primary">{lang === 'ar' ? 'العودة إلى الدليل' : 'Back to the guide'}</Link>
      </div>
    )
  }
  return (
    <form className="container guide-form" noValidate onSubmit={onSubmit}>
      {guideForm.map((s, i) => <FormSectionBlock key={i} section={s} addLabel={pick(formText.add)} />)}
      <div className="guide-form__end">
        <p className="notice"><img loading="lazy" decoding="async" src="/assets/icon-info.svg" alt="" width={20} height={20} />{pick(formText.notice)}</p>
        <label className="agree">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>{pick(formText.agree)}</span>
        </label>
        <button type="submit" className={`btn btn--primary guide-form__save${loading ? ' is-loading' : ''}`} disabled={!agree}>{pick(formText.save)}</button>
      </div>
    </form>
  )
}
