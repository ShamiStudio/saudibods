import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import { aboutPage } from '../content/about'
import './JoinCta.css'

export default function JoinCta() {
  const { pick } = useLang()
  return (
    <section className="container join-cta-wrap">
      <div className="join-cta">
        <div className="join-cta__deco" aria-hidden>
          <img loading="lazy" decoding="async" src="/assets/join-pattern-l.svg" alt="" />
          <img loading="lazy" decoding="async" src="/assets/join-pattern-r.svg" alt="" />
        </div>
        <h2>{pick(aboutPage.joinTitle)}</h2>
        <Link to="/contact" className="btn btn--white join-cta__btn"><span>{pick(aboutPage.contactUs)}</span></Link>
      </div>
    </section>
  )
}
