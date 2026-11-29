import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

type Ctx = { saved: string[]; has: (id: string) => boolean; toggle: (id: string) => boolean }
const SavedCtx = createContext<Ctx>({ saved: [], has: () => false, toggle: () => false })
const KEY = 'majalis:saved'

function load(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}

export function SavedProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch { /* ignore */ }
  }, [saved])
  const has = useCallback((id: string) => saved.includes(id), [saved])
  /** returns the new state (true = saved) */
  const toggle = useCallback((id: string) => {
    const on = !saved.includes(id)
    setSaved((s) => (on ? [...s, id] : s.filter((x) => x !== id)))
    return on
  }, [saved])
  return <SavedCtx.Provider value={{ saved, has, toggle }}>{children}</SavedCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSaved = () => useContext(SavedCtx)
