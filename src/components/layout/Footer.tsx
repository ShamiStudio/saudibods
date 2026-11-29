import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { useLang } from '../../i18n/LanguageContext'
import type { DictKey } from '../../i18n/dict'
import './Footer.css'

const cols: { title: DictKey; links: { key: DictKey; to: string; external?: boolean }[] }[] = [
  {
    title: 'footer_lists',
    links: [
      { key: 'nav_home', to: '/' },
      { key: 'nav_about', to: '/about' },
      { key: 'footer_faq', to: site.faq, external: true },
      { key: 'footer_terms', to: site.terms, external: true },
      { key: 'footer_privacy', to: site.privacy, external: true },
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
      { key: 'nav_advisory', to: '/advisory' },
      { key: 'nav_channels', to: '/channels' },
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
                    <li key={l.key}>{l.external ? <a href={l.to} target="_blank" rel="noopener noreferrer">{t(l.key)}</a> : <Link to={l.to}>{t(l.key)}</Link>}</li>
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
          <p>{t('copyright')} <span className="site-footer__cr">{lang === 'ar' ? 'س.ت' : 'C.R'} {site.cr}</span></p>
          <div className="site-footer__contact">
            <a href={`tel:${site.phone}`} className="site-footer__mail">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
              <span dir="ltr">{site.phone}</span>
            </a>
            <a href={`mailto:${site.email}`} className="site-footer__mail">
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
