import { useEffect, useState, type ReactNode } from 'react'
import { LANGUAGES, LanguageContext, type Language } from './language'

const STORAGE_KEY = 'lang'

function getInitialLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY)
  return LANGUAGES.find((lang) => lang === stored) ?? 'sv'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState(getInitialLanguage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    // Screen readers and browser translation read the language from <html lang>.
    document.documentElement.lang = lang
  }, [lang])

  return <LanguageContext value={{ lang, setLang }}>{children}</LanguageContext>
}
