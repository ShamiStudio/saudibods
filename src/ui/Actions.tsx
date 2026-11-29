import type { MouseEvent, ReactNode } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useSaved } from './Saved'
import { useToast } from './Toast'

export const SAMPLE_PDF = '/files/majalis-document.pdf'

type IconProps = { src: string; on: string; w?: number; h?: number; imgClass?: string }

/** Bookmark toggle that persists to favorites and confirms with a toast. */
export function SaveButton({ id, className = '', icon }: { id: string; className?: string; icon: IconProps }) {
  const { has, toggle } = useSaved()
  const toast = useToast()
  const { lang } = useLang()
  const on = has(id)
  const label = lang === 'ar' ? (on ? 'إزالة من المفضلة' : 'حفظ في المفضلة') : (on ? 'Remove from favorites' : 'Save to favorites')
  const click = (e: MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const now = toggle(id)
    toast(
      lang === 'ar' ? (now ? 'تم الحفظ في المفضلة' : 'تمت الإزالة من المفضلة') : (now ? 'Saved to favorites' : 'Removed from favorites'),
      now ? 'success' : 'info',
    )
  }
  return (
    <button type="button" className={`${className} save-btn${on ? ' is-saved' : ''}`} aria-pressed={on} aria-label={label} title={label} onClick={click}>
      <img decoding="async" src={on ? icon.on : icon.src} alt="" width={icon.w} height={icon.h} className={icon.imgClass} />
    </button>
  )
}

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return }
  } catch { /* fall back below */ }
  return new Promise<void>((res, rej) => {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.cssText = 'position:fixed;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    if (ok) res()
    else rej(new Error('copy failed'))
  })
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShare() {
  const toast = useToast()
  const { lang } = useLang()
  return async (path: string, title?: string) => {
    const url = new URL(path, window.location.origin).toString()
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (navigator.share && isTouch) {
      try { await navigator.share({ title: title ?? document.title, url }); return } catch (err) {
        if ((err as Error).name === 'AbortError') return
      }
    }
    try {
      await copyText(url)
      toast(lang === 'ar' ? 'تم نسخ الرابط، يمكنك مشاركته الآن' : 'Link copied, ready to share')
    } catch {
      toast(lang === 'ar' ? 'تعذّر نسخ الرابط' : 'Could not copy the link', 'error')
    }
  }
}

/** Shares a page (native share sheet on phones, copy link on desktop). */
export function ShareButton({ path, title, className = '', children }: { path: string; title?: string; className?: string; children: ReactNode }) {
  const share = useShare()
  const { lang } = useLang()
  const label = lang === 'ar' ? 'مشاركة' : 'Share'
  return (
    <button type="button" className={`${className} share-btn`} aria-label={label} title={label} onClick={(e) => { e.preventDefault(); e.stopPropagation(); share(path, title) }}>
      {children}
    </button>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDownload() {
  const toast = useToast()
  const { lang } = useLang()
  return (name = 'majalis-document.pdf', href = SAMPLE_PDF) => {
    const a = document.createElement('a')
    a.href = href
    a.download = name
    document.body.appendChild(a)
    a.click()
    a.remove()
    toast(lang === 'ar' ? 'بدأ تحميل الملف' : 'Download started')
  }
}

/** Bookmark + share pair used in detail page headers. */
export function DetailActions({ id, path, title }: { id: string; path: string; title?: string }) {
  return (
    <span className="icon-actions">
      <SaveButton id={id} icon={{ src: '/assets/icon-bookmark-primary.svg', on: '/assets/icon-bookmark-on.svg' }} />
      <ShareButton path={path} title={title}><img decoding="async" src="/assets/icon-share-primary.svg" alt="" /></ShareButton>
    </span>
  )
}
