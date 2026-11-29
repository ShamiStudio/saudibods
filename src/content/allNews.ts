import { news } from './home'
import { newsList, newsSlides, type NewsItem } from './news'

/** Home page stories expressed as NewsItems so they can be saved and listed in favorites. */
export const homeNews: NewsItem[] = [
  { id: 'featured', image: '/assets/news/slide1.webp', date: news.featured.date, readMin: 5, title: news.featured.title, excerpt: news.featured.excerpt },
  ...news.items.map((n, i) => ({ id: `h${i + 1}`, image: newsList[i % newsList.length].image, imgStyle: newsList[i % newsList.length].imgStyle, imgBg: newsList[i % newsList.length].imgBg, date: n.date, readMin: 4, title: n.title, excerpt: n.excerpt })),
]

export const allNews: NewsItem[] = [...homeNews, ...newsSlides, ...newsList.filter((n) => !newsSlides.some((s) => s.id === n.id))]
