import { education } from '../data/education'
import { skillGroups, techs } from '../data/tech'
import { useLanguage, type Localized } from '../i18n/language'
import { FadeSection } from './FadeSection'
import { TechPill } from './TechPill'

const copy: Localized<{ heading: string; skills: string }> = {
  sv: { heading: 'Utbildning', skills: 'Kompetenser' },
  en: { heading: 'Education', skills: 'Skills' },
}

export function Education() {
  const { lang } = useLanguage()
  const text = copy[lang]

  return (
    <FadeSection id="education" className="education">
      <h2>
        <span className="emoji">🎓</span> {text.heading}
      </h2>

      <div className="educationCards">
        {education.map((item) => (
          <article className="educationItem" key={item.id}>
            {item.url ? (
              <h3>
                <a href={item.url} target="_blank" rel="noreferrer" className="educationLink">
                  {item.title[lang]}
                </a>
              </h3>
            ) : (
              <h3>{item.title[lang]}</h3>
            )}
            {item.lines[lang].map((line) => (
              <p key={line}>{line}</p>
            ))}
          </article>
        ))}
      </div>

      <h3 className="skillsHeading">{text.skills}</h3>
      <div className="skillsGrid">
        {skillGroups.map((group) => (
          <div className="skillGroup" key={group.category}>
            <h4>{group.heading[lang]}</h4>
            <ul>
              {techs
                .filter((tech) => tech.category === group.category)
                .map((tech) => (
                  <TechPill key={tech.key} techKey={tech.key} as="li" />
                ))}
            </ul>
          </div>
        ))}
      </div>
    </FadeSection>
  )
}
