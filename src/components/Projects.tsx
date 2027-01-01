import { useEffect, useRef, useState } from 'react'
import arrowIcon from '../assets/arrow.png'
import { projects } from '../data/projects'
import { useLanguage, type Localized } from '../i18n/language'
import { FadeSection } from './FadeSection'
import { ProjectDetails } from './ProjectDetails'

// Must match the transition time on .fadeWrapper in style.css.
const FADE_MS = 250

const copy: Localized<{ heading: string; hint: string }> = {
  sv: {
    heading: 'Projekt',
    hint: 'Ett urval av skol- och egna projekt. Välj ett projekt nedan för att läsa mer.',
  },
  en: {
    heading: 'Projects',
    hint: 'A curated selection of school and personal projects. Choose a project below to explore it.',
  },
}

export function Projects() {
  const { lang } = useLanguage()
  const text = copy[lang]
  // Two pieces of state, so the switch can fade:
  // - selectedId updates immediately on click (highlights the tab)
  // - shownId updates after the fade-out (swaps the content)
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const [shownId, setShownId] = useState(projects[0].id)
  const [fadingOut, setFadingOut] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function selectProject(id: string) {
    if (id === selectedId) return

    setSelectedId(id)
    setFadingOut(true)

    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setShownId(id)
      setFadingOut(false)
    }, FADE_MS)
  }

  const shownProject = projects.find((project) => project.id === shownId)

  return (
    <div className="typeOfProject">
      <FadeSection id="projects">
        <h2>
          <span className="emoji">💻</span> {text.heading}
        </h2>
        <p className="projectHint">
          <i>{text.hint}</i>
        </p>

        <article className="list">
          {projects.map((project) => (
            <button
              type="button"
              key={project.id}
              className={project.id === selectedId ? 'projectItem active' : 'projectItem'}
              aria-pressed={project.id === selectedId}
              onClick={() => selectProject(project.id)}
            >
              <span className="projectTitle">{project.title}</span>
              <img src={arrowIcon} className="projectIcon" alt="" />
            </button>
          ))}
        </article>

        <div className="schoolProjects">
          <div
            id="projectDetailsWrapper"
            className={fadingOut ? 'fadeWrapper fade-out' : 'fadeWrapper'}
          >
            {shownProject && <ProjectDetails project={shownProject} />}
          </div>
        </div>
      </FadeSection>
    </div>
  )
}
