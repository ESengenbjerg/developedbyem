import { AboutMe } from './components/AboutMe'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'

export default function App() {
  return (
    <>
      <div className="background"></div>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Education />
        <Projects />
        <AboutMe />
      </main>
      <Footer />
    </>
  )
}
