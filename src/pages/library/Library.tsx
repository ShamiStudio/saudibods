import { useRef, useState } from 'react'
import { useDragScroll } from '../../hooks/useDragScroll'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import { SAMPLE_PDF, useDownload } from '../../ui/Actions'
import { libCategories, libDoc, libFiles, libraryPage as c } from '../../content/library'
import '../calendar/Calendar.css'
import './Library.css'

export default function Library() {
  const { pick } = useLang()
  const [active, setActive] = useState('articles')
  const tabsRef = useRef<HTMLDivElement>(null)
  useDragScroll(tabsRef)
  const cat = libCategories.find((x) => x.id === active)!
  const download = useDownload()
  return (
    <>
      <PageHero title={pick(c.title)}>
        <p className="page-hero__sub">{pick(c.subtitle)}</p>
      </PageHero>

      <div className="container lib-tabs drag-scroll" role="tablist" ref={tabsRef}>
        {libCategories.map((x) => (
          <button key={x.id} role="tab" aria-selected={x.id === active} className={`lib-tab${x.id === active ? ' is-active' : ''}`} onClick={() => setActive(x.id)}>
            <img loading="lazy" decoding="async" src={x.id === active && x.activeIcon ? x.activeIcon : x.icon} alt="" />
            <span>{pick(x.name)}</span>
          </button>
        ))}
      </div>

      <section className="container lib-docs" role="tabpanel">
        {Array.from({ length: 6 }).map((_, i) => (
          <article key={i} className="card lib-doc">
            <div className="lib-doc__head">
              <img loading="lazy" decoding="async" src={cat.icon} alt="" width={56} height={56} />
              <h3>{pick(libDoc.title)}</h3>
            </div>
            <p className="justify">{pick(libDoc.excerpt)}</p>
            <hr />
            <div className="lib-doc__foot">
              <span className="chip"><img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" width={18} height={18} />{libDoc.date}</span>
              <Link to={`/library/${active}/${i + 1}`} className="btn btn--primary lib-doc__btn">
                {pick(c.more)}
                <img loading="lazy" decoding="async" src="/assets/lib/arrow-white.svg" alt="" width={18} height={18} className="flip-ltr" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="lib-res">
        <div className="lib-res__bar"><div className="container"><h2>{pick(c.resources)}</h2></div></div>
        <div className="container lib-res__list">
          {libFiles.map((f, i) => (
            <a key={i} href={SAMPLE_PDF} className="lib-file" download={f.name} onClick={(e) => { e.preventDefault(); download(f.name) }}>
              <img loading="lazy" decoding="async" src="/assets/lib/pdf.svg" alt="PDF" width={42} height={49} />
              <span className="lib-file__txt"><strong dir="ltr">{f.name}</strong><small dir="ltr">{f.meta}</small></span>
              <span className="lib-file__dl"><img loading="lazy" decoding="async" src="/assets/lib/download.svg" alt="" width={21} height={21} /></span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
