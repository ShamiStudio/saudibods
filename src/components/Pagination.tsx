import { useRef } from 'react'
import './Pagination.css'

// eslint-disable-next-line react-refresh/only-export-components
export function rotate<T>(arr: T[], page: number, step = 2): T[] {
  if (!arr.length) return arr
  const k = ((page - 1) * step) % arr.length
  return [...arr.slice(k), ...arr.slice(0, k)]
}

export default function Pagination({ page, pages, onChange: change }: { page: number; pages: number; onChange: (p: number) => void }) {
  const nums = Array.from({ length: pages }, (_, i) => i + 1)
  const ref = useRef<HTMLElement>(null)
  const onChange = (p: number) => {
    if (p === page) return
    change(p)
    const sec = ref.current?.parentElement
    if (sec) {
      const top = sec.getBoundingClientRect().top + window.scrollY - 120
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' })
    }
  }
  return (
    <nav className="pagination" aria-label="pagination" ref={ref}>
      <button className="pagination__arrow" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="previous">
        <img loading="lazy" decoding="async" src="/assets/page-prev.svg" alt="" width={56} height={56} className="pg-prev" />
      </button>
      {nums.map((n) => (
        <button key={n} className={`pagination__num${n === page ? ' is-active' : ''}`} aria-current={n === page ? 'page' : undefined} onClick={() => onChange(n)}>
          {n}
        </button>
      ))}
      <button className="pagination__arrow" disabled={page === pages} onClick={() => onChange(page + 1)} aria-label="next">
        <img loading="lazy" decoding="async" src="/assets/page-prev.svg" alt="" width={56} height={56} className="pg-next" />
      </button>
    </nav>
  )
}
