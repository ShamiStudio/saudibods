import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import type { NewsItem } from '../content/news'
import { SaveButton, ShareButton } from '../ui/Actions'
import './NewsCard.css'

export function readTime(min: number, lang: 'ar' | 'en') {
  return lang === 'ar' ? `${min} دقائق قراءة` : `${min} min read`
}

export default function NewsCard({ item }: { item: NewsItem }) {
  const { pick, lang, t } = useLang()
  return (
    <article className="card news-grid-card">
      <div className="news-grid-card__img" style={item.imgBg ? { background: item.imgBg } : undefined}>
        <img loading="lazy" decoding="async" src={item.image} alt="" style={item.imgStyle} />
        <div className="news-grid-card__tools">
          <SaveButton id={`news:${item.id}`} icon={{ src: '/assets/card-bookmark.svg', on: '/assets/card-bookmark-on.svg', w: 32, h: 32 }} />
          <ShareButton path={`/news/${item.id}`} title={pick(item.title)} className="news-grid-card__share"><img decoding="async" src="/assets/card-share.svg" alt="" /></ShareButton>
        </div>
      </div>
      <div className="news-grid-card__body">
        <div className="news-grid-card__meta">
          <span className="news-grid-card__cat">
            <img loading="lazy" decoding="async" src="/assets/icon-news.svg" alt="" width={22} height={22} />
            {t('nav_news')}
          </span>
          <span className="meta-item">
            <img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" width={18} height={18} />
            {item.date}
          </span>
        </div>
        <h3>{pick(item.title)}</h3>
        <p className="justify">{pick(item.excerpt)}</p>
        <div className="news-grid-card__foot">
          <span className="meta-item">
            <img loading="lazy" decoding="async" src="/assets/icon-clock-linear.svg" alt="" width={18} height={18} />
            {readTime(item.readMin, lang)}
          </span>
          <Link to={`/news/${item.id}`} className="btn btn--sm btn--outline">
            {t('learnMore')}
            <img loading="lazy" decoding="async" src="/assets/icon-arrow-left-primary.svg" alt="" width={20} height={20} className="flip-ltr" />
          </Link>
        </div>
      </div>
    </article>
  )
}
