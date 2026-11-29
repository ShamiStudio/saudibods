import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import type { Person } from '../content/people'
import './PersonCard.css'

export default function PersonCard({ p }: { p: Person }) {
  const { pick, t } = useLang()
  return (
    <article className="card person-card">
      <div className="person-card__img"><img loading="lazy" decoding="async" src={p.image} alt="" style={p.imgStyle} /></div>
      <div className="person-card__body">
        <h3>{pick(p.name)}</h3>
        <p>{pick(p.role)}</p>
        <Link to={`/guide/${p.id}`} className="btn btn--primary person-card__btn">{t('learnMore')}</Link>
      </div>
    </article>
  )
}
