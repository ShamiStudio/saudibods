export function readTime(min: number, lang: 'ar' | 'en') {
  return lang === 'ar' ? `${min} دقائق قراءة` : `${min} min read`
}
