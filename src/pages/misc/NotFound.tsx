import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import './NotFound.css'

export default function NotFound() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  return (
    <section className="container nf">
      <div className="nf__card">
        <div className="logo-deco" aria-hidden><img src="/assets/auth-pattern.svg" alt="" /><img src="/assets/auth-pattern.svg" alt="" /></div>
        <p className="nf__code">404</p>
        <h1>{ar ? 'الصفحة غير موجودة' : 'Page not found'}</h1>
        <p className="nf__desc">{ar ? 'ربما تم نقل هذه الصفحة أو أنها قيد الإعداد حالياً. يمكنك العودة للرئيسية أو التواصل معنا.' : 'This page may have moved or is still being prepared. You can go back home or contact us.'}</p>
        <div className="nf__actions">
          <Link to="/" className="btn btn--primary">{ar ? 'العودة للرئيسية' : 'Back to home'}</Link>
          <Link to="/contact" className="btn btn--outline">{ar ? 'تواصل معنا' : 'Contact us'}</Link>
        </div>
      </div>
    </section>
  )
}
