import { GitHub, Linkedin, Mail } from 'react-feather'
import { useLanguage, type Localized } from '../i18n/language'

const heading: Localized = { sv: 'Kontakt', en: 'Contact' }

export function Footer() {
  const { lang } = useLanguage()

  return (
    <div id="contactMe">
      <footer>
        <h3>{heading[lang]}</h3>
        <section className="contactMe">
          <article>
            <a href="mailto:emilie_sengenbjerg@hotmail.com">
              <Mail className="footerIcon" /> Email
            </a>
          </article>

          <article>
            <a href="https://github.com/ESengenbjerg" target="_blank" rel="noreferrer">
              <GitHub className="footerIcon" /> GitHub
            </a>
          </article>

          <article>
            <a
              href="https://www.linkedin.com/in/emilie-sengenbjerg-6a044717b/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="footerIcon" /> LinkedIn
            </a>
          </article>
        </section>
      </footer>
    </div>
  )
}
