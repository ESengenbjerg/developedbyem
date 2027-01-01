import { skillGroups, techs } from '../data/tech'
import { useLanguage, type Localized } from '../i18n/language'
import { FadeSection } from './FadeSection'
import { TechPill } from './TechPill'

const heading: Localized = { sv: 'Kompetenser', en: 'Skills' }

export function Skills() {
  const { lang } = useLanguage()

  return (
    <FadeSection id="skills">
      <h2>
        <span className="emoji">🛠️</span> {heading[lang]}
      </h2>

      <div className="skillsGrid">
        {skillGroups.map((group) => (
          <div className="skillGroup" key={group.category}>
            <h3>{group.heading[lang]}</h3>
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
