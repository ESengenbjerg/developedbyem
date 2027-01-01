import { useState } from 'react'
import { Menu } from 'react-feather'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLanguage, type Localized } from '../i18n/language'
import { LanguageToggle } from './LanguageToggle'

// Every section the navbar tracks, in page order (see useActiveSection).
// Defined outside the component so the array is created once, not on every render.
const SECTION_IDS = ['home', 'experience', 'education', 'projects', 'aboutMe', 'contactMe'] as const

const links: { id: string; label: Localized }[] = [
  { id: 'experience', label: { sv: 'Erfarenhet', en: 'Experience' } },
  { id: 'education', label: { sv: 'Utbildning', en: 'Education' } },
  { id: 'projects', label: { sv: 'Projekt', en: 'Projects' } },
  { id: 'aboutMe', label: { sv: 'Om mig', en: 'About me' } },
  { id: 'contactMe', label: { sv: 'Kontakt', en: 'Contact' } },
]

const menuLabel: Localized = { sv: 'Meny', en: 'Menu' }

export function Nav() {
  const { lang } = useLanguage()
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

      <div className={menuOpen ? 'navRight open' : 'navRight'}>
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={activeId === link.id ? 'active' : undefined}
            onClick={closeMenu}
          >
            {link.label[lang]}
          </a>
        ))}
      </div>

      {/* Kept outside .navRight so the toggle stays visible when the mobile menu is closed. */}
      <div className="navActions">
        <LanguageToggle />
        <button
          type="button"
          className="hamburger"
          aria-label={menuLabel[lang]}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Menu />
        </button>
      </div>
    </nav>
  )
}
