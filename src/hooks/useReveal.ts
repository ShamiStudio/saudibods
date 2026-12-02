import { useEffect } from 'react'

/** Elements that fade/slide in the first time they scroll into view. */
const SELECTOR = [
  'main section > .container > *', 'main .section-heading', 'main .card', 'main .tag',
  '.home-split__img', '.home-about__img', '.data-card', '.news-featured', '.secretary', '.join-cta',
  '.lib-tab', '.mp-tab', '.plan', '.news-slide', '.center-gallery', '.dt-row > *', '.form-section',
].join(',')

/**
 * Scroll-driven reveal. Uses a lightly throttled scroll check rather than
 * IntersectionObserver so it behaves the same in every browser/embedding,
 * and leaves nothing hidden on unmount.
 */
export function useReveal(key: string) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const pending = new Set<HTMLElement>()
    const seen = new WeakSet<Element>()
    let frame = 0

    const check = () => {
      frame = 0
      const limit = window.innerHeight * 0.92
      pending.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < limit && r.bottom > 0) {
          el.classList.add('is-in')
          pending.delete(el)
        }
      })
    }
    const schedule = () => { if (!frame) frame = window.setTimeout(check, 40) }

    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (seen.has(el) || el.closest('.site-header, .site-footer, .hero, .page-hero, .reveal')) return
        seen.add(el)
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) return // visible at first paint
        el.classList.add('reveal')
        const idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
        el.style.setProperty('--reveal-delay', `${Math.min(idx, 6) * 60}ms`)
        pending.add(el)
      })
    }

    const t = window.setTimeout(() => { scan(); schedule() }, 60)
    const mo = new MutationObserver(() => { scan(); schedule() })
    const main = document.getElementById('main')
    if (main) mo.observe(main, { childList: true, subtree: true })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.clearTimeout(t)
      mo.disconnect()
      window.clearTimeout(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      pending.forEach((el) => el.classList.add('is-in'))
    }
  }, [key])
}
