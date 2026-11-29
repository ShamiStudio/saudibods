import { useLang } from '../i18n/LanguageContext'

/** Success state shown in place of a submitted form. */
export default function FormDone({ title, text, onReset, resetLabel }: { title: string; text?: string; onReset?: () => void; resetLabel?: string }) {
  const { lang } = useLang()
  return (
    <div className="form-done" role="status">
      <span className="form-done__ico"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.2 4.2L19 7" /></svg></span>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {onReset && <button type="button" className="btn btn--outline" onClick={onReset}>{resetLabel ?? (lang === 'ar' ? 'إرسال رسالة أخرى' : 'Send another message')}</button>}
    </div>
  )
}
