import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import JoinCta from '../../components/JoinCta'
import { aboutPage as c } from '../../content/about'
import './About.css'

export default function About() {
  const { pick, lang } = useLang()
  return (
    <>
      <PageHero title={pick(c.heroTitle)} />

      <section className="container about-intro">
        <div className="about-intro__text">
          <h2>{pick(c.introTitle)}</h2>
          {c.introParas.map((p, i) => <p key={i}>{pick(p)}</p>)}
        </div>
        <div className="about-intro__media">
          <div className="about-intro__img"><img loading="lazy" decoding="async" src="/assets/about-intro.webp" alt="" /></div>
        </div>
      </section>

      <section className="about-platform">
        <div className="logo-deco" aria-hidden>
          <img loading="lazy" decoding="async" src="/assets/about-section-pattern.svg" alt="" />
          <img loading="lazy" decoding="async" src="/assets/about-section-pattern.svg" alt="" />
        </div>
        <div className="container about-platform__inner">
          <div className="section-heading section-heading--center about-platform__heading">
            <h2 className="section-title">{pick(c.platformTitle)}</h2>
            <p className="section-desc">{pick(c.platformDesc)}</p>
          </div>
          <div className="about-platform__body">
            <div className="about-platform__img"><img loading="lazy" decoding="async" src="/assets/about-platform.webp" alt="" /></div>
            <div className="about-platform__features">
              {c.features.map((f, i) => (
                <div className="card about-feature" key={i}>
                  <span className="icon-chip icon-chip--lg"><img loading="lazy" decoding="async" src="/assets/about-icon-business.svg" alt="" /></span>
                  <div>
                    <h3>{pick(f.title)}</h3>
                    <p>{pick(f.desc)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container about-vg">
        <div className="about-vg__card">
          <span className="icon-chip about-vg__icon"><img loading="lazy" decoding="async" src="/assets/about-icon-vision.svg" alt="" /></span>
          <h3>{pick(c.visionTitle)}</h3>
          <p className="about-vg__text">{pick(c.vision)}</p>
        </div>
        <div className="about-vg__card">
          <span className="icon-chip about-vg__icon"><img loading="lazy" decoding="async" src="/assets/about-icon-goals.svg" alt="" /></span>
          <h3>{pick(c.goalsTitle)}</h3>
          <ul>
            {c.goals.map((g, i) => (
              <li key={i}><img loading="lazy" decoding="async" src="/assets/about-subtract.svg" alt="" width={26} height={26} />{pick(g)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-group">
        <div className="container about-group__inner">
          <div className="about-group__row">
            <div className="about-group__text">
              <h2 className="section-title">{pick(c.groupTitle)}</h2>
              <p>{pick(c.groupDesc)}</p>
            </div>
            <img loading="lazy" decoding="async" className="about-group__card" src="/assets/partner-kaleem.svg" alt={lang === 'ar' ? 'كليم' : 'Kaleem'} />
          </div>
          <div className="about-group__logos">
            <img loading="lazy" decoding="async" src="/assets/partner-images1.webp" alt="" className="logo-sq" />
            <div className="about-group__majalis">
              <span>{lang === 'ar' ? 'مجـالـس سعودية' : 'Saudi Councils'}</span>
              <i />
              <img loading="lazy" decoding="async" src="/assets/logo.svg" alt="" width={84} height={91} />
            </div>
            <img loading="lazy" decoding="async" src="/assets/partner-retail.svg" alt="Saudi Retail" className="logo-retail" />
            <img loading="lazy" decoding="async" src="/assets/partner-tibyan.svg" alt="Tibyan" className="logo-tibyan" />
          </div>
        </div>
      </section>

      <JoinCta />
    </>
  )
}
