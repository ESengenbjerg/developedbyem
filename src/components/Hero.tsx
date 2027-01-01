import profileImage from '../assets/profile.jpg'
import { useDelayedVisible } from '../hooks/useDelayedVisible'
import { useLanguage, type Localized } from '../i18n/language'

const copy: Localized<{
  imageAlt: string
  role: string
  intro: string
  lia: [before: string, after: string]
  cta: string
}> = {
  sv: {
    imageAlt: 'Porträttbild på Emilie',
    role: 'Webbutvecklare',
    intro:
      'med känsla för logik, struktur och hållbara lösningar. Tidigare specialistsjuksköterska inom högspecialiserad vård - van vid komplexitet, precision och ansvar.',
    lia: [
      'Just nu gör jag min LIA på',
      'och tar examen i maj 2027. Jag söker en plats i ett team där kodkvalitet, samarbete och att bygga saker som håller på riktigt spelar roll.',
    ],
    cta: 'Se mina projekt!',
  },
  en: {
    imageAlt: 'Portrait of Emilie',
    role: 'Web developer',
    intro:
      'with a feel for logic, structure and sustainable solutions. Former specialist nurse in highly specialised care - used to complexity, precision and responsibility.',
    lia: [
      'I am currently doing my internship at',
      'and graduate in May 2027. I am looking for a team where code quality, collaboration and building things that truly last matter.',
    ],
    cta: 'See my projects!',
  },
}

export function Hero() {
  const { lang } = useLanguage()
  const text = copy[lang]
  const imageVisible = useDelayedVisible(150)
  const textVisible = useDelayedVisible(270)

  return (
    <section id="home">
      <article className="whiteBox">
        <div className="heroContainer">
          <div className={`heroCircle heroFade${imageVisible ? ' visible' : ''}`}>
            <img src={profileImage} alt={text.imageAlt} />
          </div>

          <div className={`heroText heroFade${textVisible ? ' visible' : ''}`}>
            <h1>Emilie Sengenbjerg</h1>
            <p>
              <strong>{text.role}</strong> {text.intro}
              <br />
              <br />
              {text.lia[0]}{' '}
              <a href="https://www.itiden.se" target="_blank" rel="noreferrer">
                Itiden
              </a>{' '}
              {text.lia[1]}
            </p>

            <div className="containerCTA">
              <a href="#projects" className="btnCTA">
                {text.cta}
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
