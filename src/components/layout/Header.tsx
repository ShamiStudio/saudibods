import { useEffect, useState } from 'react'
import { site } from '../../content/site'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { navItems } from './navItems'
import './Header.css'

export function Logo({ variant = 'color' }: { variant?: 'color' | 'white' }) {
  const { lang } = useLang()
  return (
    <Link to="/" className={`logo logo--${variant}`} aria-label={lang === 'ar' ? 'مجالس سعودية' : 'Saudi Councils'}>
      <img src={variant === 'white' ? '/assets/logo-white.svg' : '/assets/logo.svg'} alt="" className="logo__mark" />
      <span className="logo__divider" />
      <span className="logo__text">{lang === 'ar' ? 'مجـالـس سعودية' : 'Saudi Councils'}</span>
    </Link>
  )
}

export default function Header() {
  const { t, toggleLang } = useLang()
  const { pathname } = useLocation()
  // the menu closes by itself on navigation: it is only "open" for the path it was opened on
  const [openFor, setOpenFor] = useState<string | null>(null)
  const open = openFor === pathname
  const setOpen = (v: boolean) => setOpenFor(v ? pathname : null)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__info">
            <a href="mailto:info@saudibods.com" className="topbar__mail">
              <img src="/assets/icon-mail.svg" alt="" width={16} height={16} />
              <span dir="ltr">info@saudibods.com</span>
            </a>
            <button className="topbar__lang" onClick={toggleLang}>
              <span>{t('switchLang')}</span>
              <img src="/assets/icon-global.svg" alt="" width={18} height={18} />
            </button>
          </div>
          <div className="topbar__social">
            <a href={site.social.x} target="_blank" rel="noopener noreferrer" aria-label="X"><img src="/assets/icon-x.svg" alt="" width={18} height={17} /></a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/assets/icon-linkedin.svg" alt="" width={18} height={17} /></a>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar__inner">
          <Logo />
          <nav className="navbar__links" aria-label="main">
            {navItems.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => `navlink${isActive ? ' is-active' : ''}`}>
                {t(n.key)}
              </NavLink>
            ))}
          </nav>
          <div className="navbar__actions">
            <Link to="/sign-in" className="btn btn--outline navbar__btn">{t('signIn')}</Link>
            <Link to="/sign-up" className="btn btn--primary navbar__btn">{t('signUp')}</Link>
          </div>
          <button className="navbar__burger" aria-label={t('menu')} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu${open ? ' is-open' : ''}`}>
        <nav className="mobile-menu__links">
          {navItems.map((n, i) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} style={{ '--i': i } as React.CSSProperties} className={({ isActive }) => `navlink${isActive ? ' is-active' : ''}`}>
              {t(n.key)}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu__actions">
          <Link to="/sign-in" className="btn btn--outline">{t('signIn')}</Link>
          <Link to="/sign-up" className="btn btn--primary">{t('signUp')}</Link>
        </div>
      </div>
    </header>
  )
}
