import coffeeImage from '../assets/coffee14.png'
import { FadeSection } from './FadeSection'

export function AboutMe() {
  return (
    <FadeSection id="aboutMe" className="aboutMe">
      <h2>
        <span className="emoji">👋</span> Om mig
      </h2>
      <article className="aboutContent">
        <div>
          <p>Jag är en utvecklare som trivs där logik möter användarvärde.</p>
          <p>
            Min bakgrund som specialistsjuksköterska har format mig till en person som är van att
            hantera komplexa situationer, tänka kritiskt och kommunicera tydligt även när det är
            mycket som händer. Det är erfarenheter jag tar med mig in i utveckling - där struktur,
            fokus och helhetsperspektiv gör stor skillnad.
          </p>
          <p>
            Efter 10 år inom högspecialiserad vård vill jag ta steget in i ett område där jag kan
            använda samma analytiska styrkor i en mer teknisk och långsiktigt hållbar riktning, med
            utrymme för stimulans och vidareutveckling.
          </p>
          <p>
            Jag trivs inom både backend och frontend, och drivs framför allt av logik,
            problemlösning och att bygga lösningar som håller över tid.
          </p>
          <p>
            Just nu studerar jag webbutveckling på Yrgo och söker en LIA-plats där jag får utvecklas
            i ett tekniskt team och bidra med både nyfikenhet och ett metodiskt arbetssätt. Nyfiken?
            Låt oss ta en kaffe - digitalt eller fysiskt!
          </p>
        </div>
        <div>
          <img className="aboutImg" src={coffeeImage} alt="" />
        </div>
      </article>
    </FadeSection>
  )
}
