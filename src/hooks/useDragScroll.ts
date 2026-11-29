import { useEffect, type RefObject } from 'react'

/**
 * Lets desktop users drag horizontal scrollers with the mouse
 * (touch devices already scroll natively). Clicks are suppressed after a drag.
 */
export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let down = false, startX = 0, startLeft = 0, dragged = false
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || el.scrollWidth <= el.clientWidth) return
      down = true; dragged = false; startX = e.clientX; startLeft = el.scrollLeft
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - startX
      if (!dragged && Math.abs(dx) > 6) { dragged = true; el.classList.add('is-dragging') }
      if (dragged) el.scrollLeft = startLeft - dx
    }
    const onUp = () => { if (!down) return; down = false; setTimeout(() => el.classList.remove('is-dragging'), 0) }
    const onClick = (e: MouseEvent) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false } }
    const onDragStart = (e: DragEvent) => e.preventDefault()
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    el.addEventListener('dragstart', onDragStart)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('dragstart', onDragStart)
    }
  }, [ref])
}
