import { GitHub, Linkedin, Mail } from 'react-feather'

export function Footer() {
  return (
    <div id="contactMe">
      <footer>
        <h3>Kontakt</h3>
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
