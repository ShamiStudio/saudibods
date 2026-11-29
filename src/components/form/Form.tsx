import { useState } from 'react'
import { useLang } from '../../i18n/LanguageContext'
import type { Field, FormSection } from '../../content/guide'
import './Form.css'

export function FieldInput({ field }: { field: Field }) {
  const { pick } = useLang()
  const [on, setOn] = useState(field.toggle ? true : false)
  const type = field.type ?? 'text'
  const ph = pick(field.ph)
  let control
  if (type === 'select' || type === 'year') {
    control = (
      <div className="input-wrap">
        <select className="input" defaultValue="" required={field.required}>
          <option value="" disabled>{ph}</option>
          {type === 'year'
            ? Array.from({ length: 40 }, (_, i) => 2026 - i).map((y) => <option key={y}>{y}</option>)
            : (field.options ?? []).map((o, i) => <option key={i}>{pick(o)}</option>)}
        </select>
        <img loading="lazy" decoding="async" src={type === 'year' ? '/assets/icon-calendar-outline.svg' : '/assets/icon-arrow-down.svg'} alt="" className="input-icon input-icon--end" />
      </div>
    )
  } else if (type === 'file') {
    control = (
      <label className="input-wrap input-file">
        <input type="file" accept="image/*" />
        <img loading="lazy" decoding="async" src="/assets/icon-paperclip.svg" alt="" className="input-icon input-icon--start" />
        <span className="input input--fake">{ph}</span>
      </label>
    )
  } else if (type === 'date') {
    control = (
      <div className="input-wrap">
        <input className="input" type="text" required={field.required} placeholder={ph} onFocus={(e) => (e.currentTarget.type = 'date')} />
        <img loading="lazy" decoding="async" src="/assets/icon-calendar-outline.svg" alt="" className="input-icon input-icon--end" />
      </div>
    )
  } else if (type === 'number') {
    control = (
      <div className="input-wrap">
        <input className="input" type="number" min={18} max={100} required={field.required} placeholder={ph} />
        <span className="input-icon input-icon--end input-stepper"><img loading="lazy" decoding="async" src="/assets/icon-num-up.svg" alt="" /><img loading="lazy" decoding="async" src="/assets/icon-num-down.svg" alt="" /></span>
      </div>
    )
  } else {
    control = <input className="input" type="text" required={field.required} placeholder={ph} />
  }
  return (
    <div className="field">
      <label className="field__label">{pick(field.label)}{field.required && <span className="req">*</span>}</label>
      <div className={field.toggle ? 'field__toggle-row' : undefined}>
        {control}
        {field.toggle && <ShowToggle on={on} setOn={setOn} />}
      </div>
    </div>
  )
}

function ShowToggle({ on, setOn }: { on: boolean; setOn: (v: boolean) => void }) {
  const { lang } = useLang()
  return (
    <span className="show-toggle">
      <button type="button" role="switch" aria-checked={on} className={`mini-switch${on ? ' is-on' : ''}`} onClick={() => setOn(!on)}><span /></button>
      {lang === 'ar' ? 'عرض في الموقع' : 'Show on site'}
    </span>
  )
}

export function FormSectionBlock({ section, addLabel }: { section: FormSection; addLabel: string }) {
  const { pick } = useLang()
  const [count, setCount] = useState(1)
  return (
    <section className="form-section">
      <h2 className="form-section__title">{pick(section.title)}</h2>
      <div className="form-section__body">
        {Array.from({ length: count }).map((_, k) => (
          <div className="form-section__group" key={k}>
            {section.rows.map((row, i) => (
              <div className={`form-grid${row.some((r) => r.toggle) ? ' form-grid--2' : ''}`} key={i}>
                {row.map((fld, j) => <FieldInput key={j} field={fld} />)}
              </div>
            ))}
          </div>
        ))}
        {section.addMore && <button type="button" className="btn btn--primary form-add" onClick={() => setCount(count + 1)}>{addLabel}</button>}
      </div>
    </section>
  )
}
