import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'

/**
 * Touch + mouse swipe for carousels. Direction-aware: in RTL the "next"
 * item sits to the left, so dragging right moves forward.
 */
export function useSwipe(onNext: () => void, onPrev: () => void, threshold = 45) {
  const { dir } = useLang()
  const start = useRef<{ x: number; y: number; id: number } | null>(null)
  const moved = useRef(false)

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    moved.current = false
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = start.current
    if (!s || s.id !== e.pointerId) return
    if (Math.abs(e.clientX - s.x) > 8) moved.current = true
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = start.current
    start.current = null
    if (!s || s.id !== e.pointerId) return
    // when the container natively scrolls (e.g. mobile layout), let the browser handle it
    const el = e.currentTarget as HTMLElement
    const ox = getComputedStyle(el).overflowX
    if ((ox === 'auto' || ox === 'scroll') && el.scrollWidth > el.clientWidth + 4) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy) * 1.2) return
    const forward = dir === 'rtl' ? dx > 0 : dx < 0
    if (forward) onNext()
    else onPrev()
  }
  // swallow the click that ends a drag so links/buttons inside don't fire
  const onClickCapture = (e: React.MouseEvent) => {
    if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false }
  }
  return {
    onPointerDown, onPointerMove, onPointerUp,
    onPointerCancel: () => { start.current = null },
    onClickCapture,
    onDragStart: (e: React.DragEvent) => e.preventDefault(),
    style: { touchAction: 'pan-y' } as React.CSSProperties,
  }
}
