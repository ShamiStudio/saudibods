import type { ReactNode } from 'react'
import './PageHero.css'

export default function PageHero({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="container page-hero-wrap">
      <section className="page-hero">
        <div className="page-hero__deco" aria-hidden>
          <img loading="lazy" decoding="async" src="/assets/about-hero-pattern-l.svg" alt="" />
          <img loading="lazy" decoding="async" src="/assets/about-hero-pattern-r.svg" alt="" />
        </div>
        <div className="page-hero__content">
          <h1>{title}</h1>
          {children}
        </div>
      </section>
    </div>
  )
}
