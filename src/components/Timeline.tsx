import type { ComponentType } from 'react'
import { Activity, BookOpen, Code } from 'react-feather'
import { timeline, type TimelineItem } from '../data/timeline'
import { useLanguage, type Localized } from '../i18n/language'
import { FadeSection } from './FadeSection'
import { Flask, GraduationCap } from './icons'

const heading: Localized = { sv: 'Erfarenhet & utbildning', en: 'Experience & education' }

const icons: Record<TimelineItem['icon'], ComponentType> = {
  code: Code,
  care: Activity,
  study: BookOpen,
  graduation: GraduationCap,
  science: Flask,
}

export function Timeline() {
  const { lang } = useLanguage()

  return (
    <FadeSection id="timeline">
      <h2>
        <span className="emoji">⭐</span> {heading[lang]}
      </h2>

      <ol className="timeline">
        {timeline.map((item) => {
          const Icon = icons[item.icon]

          return (
            <li className="timelineItem" key={item.id}>
              <span className="timelineIcon" aria-hidden="true">
                <Icon />
              </span>
              <h3>{item.title[lang]}</h3>
              {(item.organisation || item.period) && (
                <p>
                  {item.organisation &&
                    (item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer">
                        {item.organisation[lang]}
                      </a>
                    ) : (
                      <strong>{item.organisation[lang]}</strong>
                    ))}
                  {item.organisation && item.period && ' '}
                  {item.period && <span className="period">· {item.period[lang]}</span>}
                </p>
              )}
              {item.lines?.[lang].map((line) => (
                <p key={line}>{line}</p>
              ))}
              {item.tags && (
                <ul className="tagList">
                  {item.tags[lang].map((tag) => (
                    <li className="pill accent" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </FadeSection>
  )
}
