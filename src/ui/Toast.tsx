import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import './ui.css'

export type ToastKind = 'success' | 'info' | 'error'
type Item = { id: number; msg: string; kind: ToastKind; out?: boolean }
type Push = (msg: string, kind?: ToastKind) => void

const ToastCtx = createContext<Push>(() => {})

const icons: Record<ToastKind, ReactNode> = {
  success: <path d="M5 12.5l4.2 4.2L19 7" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.6v.1" /></>,
  error: <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>,
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([])
  const seq = useRef(0)
  const dismiss = useCallback((id: number) => {
    setItems((s) => s.map((x) => (x.id === id ? { ...x, out: true } : x)))
    window.setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), 260)
  }, [])
  const push = useCallback<Push>((msg, kind = 'success') => {
    const id = ++seq.current
    setItems((s) => [...s.slice(-2), { id, msg, kind }])
    window.setTimeout(() => dismiss(id), 3400)
  }, [dismiss])
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {items.map((x) => (
          <div key={x.id} className={`toast toast--${x.kind}${x.out ? ' is-out' : ''}`} onClick={() => dismiss(x.id)}>
            <span className="toast__ico"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{icons[x.kind]}</svg></span>
            <span>{x.msg}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(ToastCtx)
