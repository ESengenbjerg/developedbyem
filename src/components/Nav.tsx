import { useState } from 'react'
import { Menu } from 'react-feather'
import { useActiveSection } from '../hooks/useActiveSection'

// Every section the navbar tracks, in page order (see useActiveSection).
// Defined outside the component so the array is created once, not on every render.
const SECTION_IDS = ['home', 'education', 'projects', 'aboutMe', 'contactMe'] as const

const links = [
  { id: 'education', label: 'Utbildning' },
  { id: 'projects', label: 'Projekt' },
  { id: 'aboutMe', label: 'Om mig' },
  { id: 'contactMe', label: 'Kontakt' },
]

export function Nav() {
  const activeId = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav>
      <div className="navLeft">
        <a href="#home" className={activeId === 'home' ? 'active' : undefined} onClick={closeMenu}>
          Emilie Sengenbjerg
        </a>
      </div>

      <button
        type="button"
        className="hamburger"
        aria-label="Meny"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <Menu />
      </button>

      <div className={menuOpen ? 'navRight open' : 'navRight'}>
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={activeId === link.id ? 'active' : undefined}
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
