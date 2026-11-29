import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import PersonCard from '../../components/PersonCard'
import Pagination, { rotate } from '../../components/Pagination'
import { guidePage as g, guidePeople } from '../../content/guide'
import '../calendar/Calendar.css'
import './Guide.css'

export default function Guide() {
  const { pick, lang } = useLang()
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const query = q.trim().toLowerCase()
  const list = rotate(guidePeople, query ? 1 : page)
    .filter((p) => !query || [p.name.ar, p.name.en, p.role.ar, p.role.en].some((v) => v.toLowerCase().includes(query)))
    .map((p) => ({ ...p, image: '/assets/logo.svg', imgStyle: { objectFit: 'contain', padding: '20px 60px' } }))
  return (
    <>
      <PageHero title={pick(g.title)}>
        <p className="page-hero__sub">{pick(g.subtitle)}</p>
      </PageHero>
      <div className="guide-bar">
        <div className="container guide-bar__inner">
          <label className="guide-search">
            <img loading="lazy" decoding="async" src="/assets/icon-search.svg" alt="" width={16} height={16} />
            <input type="search" placeholder={pick(g.search)} value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <Link to="/guide/request" className="btn btn--primary guide-bar__btn">{pick(g.requestAdd)}</Link>
        </div>
      </div>
      <section className="container guide-list">
        <div className="guide-grid">
          {list.map((p) => <PersonCard key={p.id} p={p} />)}
        </div>
        {!list.length && (
          <div className="acc-empty guide-empty">
            {lang === 'ar' ? `لا توجد نتائج مطابقة لـ "${q}"` : `No results for "${q}"`}
            <button type="button" className="btn btn--outline" onClick={() => setQ('')}>{lang === 'ar' ? 'مسح البحث' : 'Clear search'}</button>
          </div>
        )}
        {!query && <Pagination page={page} pages={3} onChange={setPage} />}
      </section>
    </>
  )
}
