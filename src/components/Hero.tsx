import { useDelayedVisible } from '../hooks/useDelayedVisible'

export function Hero() {
  const imageVisible = useDelayedVisible(150)
  const textVisible = useDelayedVisible(270)

  return (
    <section id="home">
      <article className="whiteBox">
        <div className="heroContainer">
          <div className={`heroCircle heroFade${imageVisible ? ' visible' : ''}`}>
            {/* Served from public/profile.jpeg */}
            <img src="/profile.jpeg" alt="Profile picture of me" />
          </div>

          <div className={`heroText heroFade${textVisible ? ' visible' : ''}`}>
            <h1>Emilie Sengenbjerg</h1>
            <p>
              <strong>Webbutvecklarstudent</strong> med känsla för logik, struktur och hållbara
              lösningar. Tidigare specialistsjuksköterska inom högspecialiserad vård - van vid
              komplexitet, precision och ansvar.
              <br />
              <br />
              Jag söker en <strong>LIA</strong> (nov -26 -- maj -27) där jag får fortsätta utvecklas
              och bidra med tekniskt tänkande, noggrannhet och kvalitet.
            </p>

            <div className="containerCTA">
              <a href="#projects" className="btnCTA">
                Se mina projekt!
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
