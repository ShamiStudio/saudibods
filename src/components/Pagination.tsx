import './Pagination.css'

export default function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  const nums = Array.from({ length: pages }, (_, i) => i + 1)
  return (
    <nav className="pagination" aria-label="pagination">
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
