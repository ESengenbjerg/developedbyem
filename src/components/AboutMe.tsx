import coffeeImage from '../assets/coffee.webp'
import { useLanguage, type Localized } from '../i18n/language'
import { FadeSection } from './FadeSection'

const copy: Localized<{ heading: string; paragraphs: string[] }> = {
  sv: {
    heading: 'Om mig',
    paragraphs: [
      'Jag är en utvecklare som trivs där logik möter användarvärde.',
      'Efter tio år i vården bytte jag bana för att arbeta mer med logik, system och långsiktiga lösningar. Webbutveckling ger mig samma känsla av fokus, precision och problemlösning som den högspecialiserade vården - men i en miljö där jag kan bygga, förbättra och utvecklas kontinuerligt.',
      'Från vården tar jag med mig vanan att hantera komplexa situationer, tänka kritiskt och kommunicera tydligt även när det är mycket som händer - och att snabbt sätta mig in i nya team och verksamheter.',
      'Jag trivs inom både frontend och backend, och drivs framför allt av problemlösning och att bygga lösningar som håller över tid.',
      'I maj 2027 tar jag examen från Yrgo och är redo för mitt nästa team. Låter det som att vi skulle passa ihop? Hör av dig, så tar vi en kaffe och pratar om vad jag kan bidra med - på plats eller digitalt.',
    ],
  },
  en: {
    heading: 'About me',
    paragraphs: [
      'I am a developer who thrives where logic meets user value.',
      'After ten years in healthcare, I changed careers to work more with logic, systems and long-term solutions. Web development gives me the same sense of focus, precision and problem solving as highly specialised care - but in an environment where I can build, improve and grow continuously.',
      'From healthcare I bring the habit of handling complex situations, thinking critically and communicating clearly even when a lot is happening - and of getting up to speed quickly in new teams and organisations.',
      'I enjoy both frontend and backend, and I am driven above all by problem solving and building solutions that stand the test of time.',
      'I graduate from Yrgo in May 2027 and am ready for my next team. Sound like a good fit? Get in touch and let’s talk over a coffee about what I can bring to your team - in person or online.',
    ],
  },
}

export function AboutMe() {
  const { lang } = useLanguage()
  const text = copy[lang]

  return (
    <FadeSection id="aboutMe" className="aboutMe">
      <h2>
        <span className="emoji">👋</span> {text.heading}
      </h2>
      <article className="aboutContent">
        <div>
          {text.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div>
          <img className="aboutImg" src={coffeeImage} alt="" />
        </div>
      </article>
    </FadeSection>
  )
}
