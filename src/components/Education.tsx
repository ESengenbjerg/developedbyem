import { education } from '../data/education'
import { skillGroups, techs } from '../data/tech'
import { FadeSection } from './FadeSection'
import { TechPill } from './TechPill'

export function Education() {
  return (
    <FadeSection id="education" className="education">
      <h2>
        <span className="emoji">🎓</span> Utbildning
      </h2>

      <div className="educationContent">
        <article className="educationLeft">
          {education.map((item) => (
            <div className="educationItem" key={item.title}>
              {item.url ? (
                <h3 className="educationLink">
                  <a href={item.url} target="_blank" rel="noreferrer" className="educationLink">
                    {item.title}
                  </a>
                </h3>
              ) : (
                <h3>{item.title}</h3>
              )}
              {item.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </article>

        <article className="educationRight">
          {skillGroups.map((group) => (
            <ul key={group.category}>
              {/* The heading sits in an <li> because a <ul> may only contain <li>s. */}
              <li>
                <h3>{group.heading}</h3>
              </li>
              {techs
                .filter((tech) => tech.category === group.category)
                .map((tech) => (
                  <TechPill key={tech.key} techKey={tech.key} as="li" />
                ))}
            </ul>
          ))}
        </article>
      </div>
    </FadeSection>
  )
}
