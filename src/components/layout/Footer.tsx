import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { useLang } from '../../i18n/LanguageContext'
import type { DictKey } from '../../i18n/dict'
import './Footer.css'

const cols: { title: DictKey; links: { key: DictKey; to: string }[] }[] = [
  {
    title: 'footer_lists',
    links: [
      { key: 'nav_home', to: '/' },
      { key: 'nav_about', to: '/about' },
      { key: 'footer_faq', to: '/faq' },
      { key: 'footer_terms', to: '/terms' },
      { key: 'footer_privacy', to: '/privacy' },
      { key: 'footer_contact', to: '/contact' },
    ],
  },
  {
    title: 'footer_content',
    links: [
      { key: 'nav_news', to: '/news' },
      { key: 'footer_articles', to: '/library' },
      { key: 'nav_guide', to: '/guide' },
      { key: 'nav_library', to: '/library' },
      { key: 'nav_calendar', to: '/calendar' },
      { key: 'footer_reports', to: '/library' },
    ],
  },
  {
    title: 'footer_services',
    links: [
      { key: 'footer_register', to: '/sign-up' },
      { key: 'nav_data', to: '/data' },
      { key: 'footer_toolsSolutions', to: '/tools' },
      { key: 'footer_forms', to: '/library' },
    ],
  },
]

export default function Footer() {
  const { t, lang } = useLang()
  return (
    <footer className="site-footer">
      <div className="logo-deco" aria-hidden>
        <img loading="lazy" decoding="async" src="/assets/logo-pattern-footer.svg" alt="" />
        <img loading="lazy" decoding="async" src="/assets/logo-pattern-footer.svg" alt="" />
      </div>
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__cols">
            {cols.map((c) => (
              <div key={c.title} className="site-footer__col">
                <h4>{t(c.title)}</h4>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.key}><Link to={l.to}>{t(l.key)}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link to="/" className="site-footer__brand">
            <span>{lang === 'ar' ? 'مجالس سعودية' : 'Saudi Councils'}</span>
            <i />
            <img loading="lazy" decoding="async" src="/assets/logo-white.svg" alt="" width={88} height={96} />
          </Link>
        </div>
        <div className="site-footer__bottom">
          <p>{t('copyright')}</p>
          <div className="site-footer__contact">
            <a href="mailto:info@saudibods.com" className="site-footer__mail">
              <img loading="lazy" decoding="async" src="/assets/footer-mail.svg" alt="" width={20} height={20} />
              <span dir="ltr">info@saudibods.com</span>
            </a>
            <div className="site-footer__social">
              <a href={site.social.x} target="_blank" rel="noopener noreferrer" aria-label="X"><img loading="lazy" decoding="async" src="/assets/footer-x.svg" alt="" width={18} height={17} /></a>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img loading="lazy" decoding="async" src="/assets/footer-linkedin.svg" alt="" width={18} height={17} /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
