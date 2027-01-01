import { Fragment } from 'react'
import type {
  Paragraphs,
  Project,
  ProjectDetails as Details,
  ProjectMode,
  ProjectType,
} from '../data/projects'
import { useLanguage, type Localized } from '../i18n/language'
import { TechPill } from './TechPill'

const labels: Localized<{
  type: string
  when: string
  duration: string
  tech: string
  links: string
  website: string
  repository: string
  about: string
  details: string
  types: Record<ProjectType, string>
  modes: Record<ProjectMode, string>
  sections: Record<keyof Details, string>
}> = {
  sv: {
    type: 'Typ',
    when: 'När',
    duration: 'Längd',
    tech: 'Teknik',
    links: 'Länkar',
    website: 'Webbplats',
    repository: 'Kod',
    about: 'Om',
    details: 'Detaljer',
    types: { school: 'Skolprojekt', side: 'Eget projekt' },
    modes: { individual: 'Individuellt', pair: 'Par', group: 'Grupp' },
    sections: {
      purpose: 'Syfte',
      approach: 'Tillvägagångssätt',
      learnings: 'Lärdomar',
      feedback: 'Feedback',
      improvements: 'Förbättringar',
    },
  },
  en: {
    type: 'Type',
    when: 'When',
    duration: 'Duration',
    tech: 'Tech',
    links: 'Links',
    website: 'Website',
    repository: 'Repository',
    about: 'About',
    details: 'Details',
    types: { school: 'School Project', side: 'Side Project' },
    modes: { individual: 'Individual', pair: 'Pair', group: 'Group' },
    sections: {
      purpose: 'Purpose',
      approach: 'Approach',
      learnings: 'Learnings',
      feedback: 'Feedback',
      improvements: 'Improvements',
    },
  },
}

// Fixes the order the detail sections are shown in.
const SECTION_ORDER: (keyof Details)[] = [
  'purpose',
  'approach',
  'learnings',
  'feedback',
  'improvements',
]

function Text({ value }: { value: Paragraphs }) {
  if (typeof value === 'string') return value

  return value.map((paragraph, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {paragraph}
    </Fragment>
  ))
}

export function ProjectDetails({ project }: { project: Project }) {
  const { lang } = useLanguage()
  const label = labels[lang]
  const details = project.details[lang]
  const { links } = project
  const hasLinks = Boolean(links.website || links.github)

  return (
    <article className="projectDetails active">
      <div className="projectLeftColumn">
        <p>
          <strong>{label.type}: </strong>
          {label.types[project.type]} - {label.modes[project.mode]}
        </p>
        <p>
          <strong>{label.when}: </strong>
          {project.when[lang]}
        </p>
        <p>
          <strong>{label.duration}: </strong>
          {project.duration[lang]}
        </p>

        <div className="mediaContainerProjects">
          <div className="projectTech">
            <p className="techs">
              <strong>{label.tech}: </strong>
            </p>
            {project.tech.map((key) => (
              <TechPill key={key} techKey={key} className="pillProject" />
            ))}
          </div>

          {hasLinks && (
            <div>
              <p className="links">
                <strong>{label.links}: </strong>
              </p>
              <div className="projectHeaderButtons">
                {links.website && (
                  <a
                    href={links.website}
                    target="_blank"
                    rel="noreferrer"
                    className="projectButton"
                  >
                    {label.website}
                  </a>
                )}
                {links.github && (
                  <a href={links.github} target="_blank" rel="noreferrer" className="projectButton">
                    {label.repository}
                  </a>
                )}
              </div>
              {project.note && <p>{project.note[lang]}</p>}
            </div>
          )}
        </div>
      </div>

      <div className="projectRightColumn">
        <p className="intro">
          <strong>{label.about}: </strong>
          {project.intro[lang]}
        </p>

        <p>
          <strong>{label.details}: </strong>
        </p>
        <ul>
          {SECTION_ORDER.map((key) => {
            const value = details[key]
            if (!value) return null

            return (
              <li key={key}>
                <strong>{label.sections[key]}: </strong>
                <Text value={value} />
              </li>
            )
          })}
        </ul>
      </div>
    </article>
  )
}
