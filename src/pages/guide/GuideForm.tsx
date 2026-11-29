import { useState, type FormEvent } from 'react'
import { useLang } from '../../i18n/LanguageContext'
import { FormSectionBlock } from '../../components/form/Form'
import { formText, guideForm } from '../../content/guide'
import './GuideForm.css'

export default function GuideForm() {
  const { pick } = useLang()
  const [agree, setAgree] = useState(false)
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); if (agree) setSent(true) }
  return (
    <form className="container guide-form" onSubmit={submit}>
      {guideForm.map((s, i) => <FormSectionBlock key={i} section={s} addLabel={pick(formText.add)} />)}
      <div className="guide-form__end">
        <p className="notice"><img loading="lazy" decoding="async" src="/assets/icon-info.svg" alt="" width={20} height={20} />{pick(formText.notice)}</p>
        <label className="agree">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>{pick(formText.agree)}</span>
        </label>
        <button type="submit" className="btn btn--primary guide-form__save" disabled={!agree}>{pick(formText.save)}</button>
        {sent && <p className="guide-form__ok" role="status">✓</p>}
      </div>
    </form>
  )
}
