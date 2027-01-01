import { useEffect, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { LANGUAGES, LanguageContext, type Language } from './language'

const STORAGE_KEY = 'lang'

function getInitialLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY)
  return LANGUAGES.find((lang) => lang === stored) ?? 'sv'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState(getInitialLanguage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    // Screen readers and browser translation read the language from <html lang>.
    document.documentElement.lang = lang
  }, [lang])

  function setLang(next: Language) {
    if (next === lang) return

    // Browsers without View Transitions just switch instantly.
    if (!document.startViewTransition) {
      setLangState(next)
      return
    }

    // flushSync makes React update the DOM inside the callback,
    // so the browser can fade from the old text to the new.
    document.startViewTransition(() => flushSync(() => setLangState(next)))
  }

  return <LanguageContext value={{ lang, setLang }}>{children}</LanguageContext>
}
