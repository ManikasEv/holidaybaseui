import en from './locales/en'
import el from './locales/el'
import de from './locales/de'
import fr from './locales/fr'
import it from './locales/it'

export const languages = [
  { code: 'en', label: 'English', short: 'EN', locale: 'en_US', htmlLang: 'en' },
  { code: 'el', label: 'Ελληνικά', short: 'EL', locale: 'el_GR', htmlLang: 'el' },
  { code: 'de', label: 'Deutsch', short: 'DE', locale: 'de_DE', htmlLang: 'de' },
  { code: 'fr', label: 'Français', short: 'FR', locale: 'fr_FR', htmlLang: 'fr' },
  { code: 'it', label: 'Italiano', short: 'IT', locale: 'it_IT', htmlLang: 'it' },
]

export const messages = { en, el, de, fr, it }

export const DEFAULT_LANG = 'en'
export const STORAGE_KEY = 'hb-lang'

export function resolveLang(code) {
  return messages[code] ? code : DEFAULT_LANG
}

export function detectLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl && messages[fromUrl]) return fromUrl
  } catch {
    /* ignore */
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && messages[saved]) return saved
  } catch {
    /* ignore */
  }

  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase()
  return resolveLang(browser)
}

/** Simple path lookup with {var} interpolation */
export function translate(dict, path, vars) {
  const value = path.split('.').reduce((obj, key) => obj?.[key], dict)
  if (value == null) return path
  if (typeof value !== 'string') return value
  if (!vars) return value
  return Object.entries(vars).reduce(
    (str, [key, val]) => str.replaceAll(`{${key}}`, String(val)),
    value,
  )
}
