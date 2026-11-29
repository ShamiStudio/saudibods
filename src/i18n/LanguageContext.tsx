import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { dict, type DictKey, type Lang } from './dict'

type Ctx = {
  lang: Lang
  dir: 'rtl' | 'ltr'
  setLang: (l: Lang) => void
  toggleLang: () => void
  t: (k: DictKey) => string
  /** pick a value from a bilingual object */
  pick: <T>(v: { ar: T; en: T }) => T
}
const LanguageContext = createContext<Ctx | null>(null)

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'ar' || q === 'en') return q
    return (localStorage.getItem('lang') as Lang) || 'ar'
  } catch {
    return 'ar'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    document.title = dict[lang].siteName
    try { localStorage.setItem('lang', lang) } catch { /* ignore */ }
  }, [lang, dir])
  const value: Ctx = {
    lang,
    dir,
    setLang,
    toggleLang: () => setLang(lang === 'ar' ? 'en' : 'ar'),
    t: (k) => dict[lang][k] ?? k,
    pick: (v) => v[lang],
  }
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const c = useContext(LanguageContext)
  if (!c) throw new Error('useLang must be used inside LanguageProvider')
  return c
}
