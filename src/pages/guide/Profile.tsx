import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { formText, guidePage, profile as p } from '../../content/guide'
import '../news/NewsDetails.css'
import './Profile.css'

export default function Profile() {
  const { pick } = useLang()
  return (
    <>
      <nav className="breadcrumb" aria-label="breadcrumb">
        <div className="container breadcrumb__inner">
          <Link to="/guide">{pick(guidePage.title)}</Link>
          <img loading="lazy" decoding="async" src="/assets/breadcrumb-chevron.svg" alt="" width={16} height={16} />
          <span className="breadcrumb__current">{pick(p.name)}</span>
        </div>
      </nav>
      <section className="container profile">
        <aside className="profile-card">
          <div className="profile-card__img"><img loading="lazy" decoding="async" src={p.image} alt="" /></div>
          <h1>{pick(p.name)}</h1>
          <p>{pick(p.role)}</p>
          <div className="profile-card__actions">
            <Link to="/guide/request" className="btn btn--primary"><img loading="lazy" decoding="async" src="/assets/icon-edit.svg" alt="" width={20} height={20} />{pick(p.update)}</Link>
            <button className="btn profile-card__pdf" onClick={() => window.print()}><img loading="lazy" decoding="async" src="/assets/icon-import.svg" alt="" width={20} height={20} /><span>{pick(p.pdf)}</span></button>
          </div>
        </aside>
        <div className="profile-cv">
          <img loading="lazy" decoding="async" className="profile-cv__deco" src="/assets/detail-pattern.svg" alt="" aria-hidden />
          <div className="profile-cv__timeline" aria-hidden />
          {p.sections.map((s, i) => (
            <section key={i} className="cv-sec">
              <span className="cv-sec__dot" aria-hidden><img loading="lazy" decoding="async" src="/assets/logo.svg" alt="" /></span>
              <h2><img loading="lazy" decoding="async" src={s.icon} alt="" width={32} height={32} />{pick(s.title)}</h2>
              <ul>
                {s.items.map((it, j) => (
                  <li key={j}>{pick(it.text)} {/^\d/.test(it.year) && <span className="cv-sep">|</span>} <strong>{it.year.replace('{now}', pick(formText.now))}</strong></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
