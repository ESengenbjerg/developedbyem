import { experience } from '../data/experience'
import { useLanguage, type Localized } from '../i18n/language'
import { FadeSection } from './FadeSection'

const heading: Localized = { sv: 'Erfarenhet', en: 'Experience' }

export function Experience() {
  const { lang } = useLanguage()

  return (
    <FadeSection id="experience" className="experience">
      <h2>
        <span className="emoji">💼</span> {heading[lang]}
      </h2>

      <article>
        {experience.map((item) => (
          <div className="experienceItem" key={item.id}>
            <h3>{item.role[lang]}</h3>
            <p>
              <strong>{item.organisation[lang]}</strong> · {item.period[lang]}
            </p>
            {item.lines[lang].map((line) => (
              <p key={line}>{line}</p>
            ))}
            {item.link && (
              <p>
                <a href={item.link.url} target="_blank" rel="noreferrer">
                  {item.link.label[lang]}
                </a>
              </p>
            )}
          </div>
        ))}
      </article>
    </FadeSection>
  )
}
