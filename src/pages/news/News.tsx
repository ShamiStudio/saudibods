import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { useSwipe } from '../../hooks/useSwipe'
import NewsCard from '../../components/NewsCard'
import { readTime } from '../../utils/readTime'
import Pagination, { rotate } from '../../components/Pagination'
import { newsList, newsSlides, type NewsItem } from '../../content/news'
import { SaveButton, ShareButton } from '../../ui/Actions'
import './News.css'

function Slide({ item, active }: { item: NewsItem; active: boolean }) {
  const { pick, lang, t } = useLang()
  return (
    <article className={`news-slide${active ? ' is-active' : ''}`}>
      <div className="news-slide__img"><img loading="lazy" decoding="async" src={item.image} alt="" style={item.imgStyle} /></div>
      <div className="news-slide__body">
        <span className="badge-soft news-slide__badge">
          <img loading="lazy" decoding="async" src="/assets/icon-news-2.svg" alt="" />
          {lang === 'ar' ? 'اخر الأخبار' : 'Latest news'}
        </span>
        <h3>{pick(item.title)}</h3>
        <p>
          {pick(item.excerpt)} <Link to={`/news/${item.id}`} className="read-more">{t('readMore')}</Link>
        </p>
        <div className="news-slide__foot">
          <div className="news-slide__meta">
            <span><img loading="lazy" decoding="async" src="/assets/icon-clock-linear.svg" alt="" />{readTime(item.readMin, lang)}</span>
            <i />
            <span><img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" />{item.date}</span>
          </div>
          <div className="news-slide__actions">
            <SaveButton id={`news:${item.id}`} icon={{ src: '/assets/icon-bookmark-btn.svg', on: '/assets/icon-bookmark-btn-on.svg', imgClass: 'bm' }} />
            <ShareButton path={`/news/${item.id}`} title={pick(item.title)} className="icon-btn icon-btn--primary"><img decoding="async" src="/assets/icon-share-white.svg" alt="" className="sh" /></ShareButton>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function News() {
  const { lang } = useLang()
  const [active, setActive] = useState(1)
  const [page, setPage] = useState(1)
  const n = newsSlides.length
  const order = [(active - 1 + n) % n, active, (active + 1) % n]
  const swipe = useSwipe(() => setActive((active + 1) % n), () => setActive((active - 1 + n) % n))
  return (
    <>
      <section className="news-featured-sec">
        <div className="container news-featured-sec__head">
          <h1 className="section-title">{lang === 'ar' ? 'آخر الأخبار' : 'Latest news'}</h1>
          <div className="slider-nav">
            <button className="slider-btn" onClick={() => setActive((active - 1 + n) % n)} aria-label="previous">
              <img loading="lazy" decoding="async" src="/assets/slider-arrow-dark.svg" alt="" width={24} height={24} className="flip-ltr rot-180" />
            </button>
            <button className="slider-btn slider-btn--primary" onClick={() => setActive((active + 1) % n)} aria-label="next">
              <img loading="lazy" decoding="async" src="/assets/slider-arrow-white.svg" alt="" width={24} height={24} className="flip-ltr" />
            </button>
          </div>
        </div>
        <div className="news-slides swipeable" {...swipe}>
          {order.map((i, pos) => <Slide key={`${i}-${pos}`} item={newsSlides[i]} active={pos === 1} />)}
        </div>
      </section>

      <section className="container news-grid-sec">
        <div className="news-grid">
          {rotate(newsList, page).map((item) => <NewsCard key={item.id} item={item} />)}
        </div>
        <Pagination page={page} pages={3} onChange={setPage} />
      </section>
    </>
  )
}
