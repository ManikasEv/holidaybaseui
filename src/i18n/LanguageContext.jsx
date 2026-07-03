import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  DEFAULT_LANG,
  STORAGE_KEY,
  detectLang,
  languages,
  messages,
  resolveLang,
  translate,
} from './index'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG)

  useEffect(() => {
    setLangState(detectLang())
  }, [])

  const setLang = useCallback((code) => {
    const next = resolveLang(code)
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const dict = messages[lang] ?? messages[DEFAULT_LANG]

  const t = useCallback(
    (path, vars) => translate(dict, path, vars),
    [dict],
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      m: dict,
      languages,
      language: languages.find((l) => l.code === lang) ?? languages[0],
    }),
    [lang, setLang, t, dict],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider')
  return ctx
}
