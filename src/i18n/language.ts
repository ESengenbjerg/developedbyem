import { createContext, useContext } from 'react'

export type Language = 'sv' | 'en'

export const LANGUAGES: Language[] = ['sv', 'en']

// Every user-facing text is stored in both languages, so a missing translation is a compile error.
export type Localized<T = string> = Record<Language, T>

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return context
}
