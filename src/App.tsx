import { AboutMe } from './components/AboutMe'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'

export default function App() {
  return (
    <>
      <div className="background"></div>
      <Nav />
      <main>
        <Hero />
        <Timeline />
        <Skills />
        <Projects />
        <AboutMe />
      </main>
      <Footer />
    </>
  )
}
