import { LANGUAGES, useLanguage } from '../i18n/language'

export function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="languageToggle" role="group" aria-label={lang === 'sv' ? 'Språk' : 'Language'}>
      {LANGUAGES.map((option) => (
        <button
          type="button"
          key={option}
          className={option === lang ? 'active' : undefined}
          aria-pressed={option === lang}
          onClick={() => setLang(option)}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
