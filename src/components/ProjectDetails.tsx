import { Fragment } from 'react'
import type { Paragraphs, Project, ProjectDetails as Details } from '../data/projects'
import { TechPill } from './TechPill'

const detailLabels: { key: keyof Details; label: string }[] = [
  { key: 'purpose', label: 'Purpose' },
  { key: 'approach', label: 'Approach' },
  { key: 'learnings', label: 'Learnings' },
  { key: 'feedback', label: 'Feedback' },
  { key: 'improvements', label: 'Improvements' },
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
  const { links } = project
  const hasLinks = Boolean(links.website || links.github)

  return (
    <article className="projectDetails active">
      <div className="projectLeftColumn">
        <p>
          <strong>Type: </strong>
          {project.type} - {project.mode}
        </p>
        <p>
          <strong>When: </strong>
          {project.when}
        </p>
        <p>
          <strong>Duration: </strong>
          {project.duration}
        </p>

        <div className="mediaContainerProjects">
          <div className="projectTech">
            <p className="techs">
              <strong>Tech: </strong>
            </p>
            {project.tech.map((key) => (
              <TechPill key={key} techKey={key} className="pillProject" />
            ))}
          </div>

          {hasLinks && (
            <div>
              <p className="links">
                <strong>Links: </strong>
              </p>
              <div className="projectHeaderButtons">
                {links.website && (
                  <a
                    href={links.website}
                    target="_blank"
                    rel="noreferrer"
                    className="projectButton"
                  >
                    Website
                  </a>
                )}
                {links.github && (
                  <a href={links.github} target="_blank" rel="noreferrer" className="projectButton">
                    Repository
                  </a>
                )}
              </div>
              {project.note && <p>{project.note}</p>}
            </div>
          )}
        </div>
      </div>

      <div className="projectRightColumn">
        <p className="intro">
          <strong>About: </strong>
          {project.intro}
        </p>

        <p>
          <strong>Details: </strong>
        </p>
        <ul>
          {detailLabels.map(({ key, label }) => {
            const value = project.details[key]
            if (!value) return null

            return (
              <li key={key}>
                <strong>{label}: </strong>
                <Text value={value} />
              </li>
            )
          })}
        </ul>
      </div>
    </article>
  )
}
