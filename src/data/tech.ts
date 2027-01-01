import type { Localized } from '../i18n/language'

// - The order within each category is the order shown on the page: strongest first.
// - `category` is also a CSS class (.frontend, .backend, .db, .tools),
//   which controls the pill's colour.

export type TechCategory = 'frontend' | 'backend' | 'db' | 'tools'

export type Tech = {
  key: string
  label: string
  category: TechCategory
}

export const techs = [
  { key: 'typescript', label: 'TypeScript', category: 'frontend' },
  { key: 'react', label: 'React', category: 'frontend' },
  { key: 'react-native', label: 'React Native (Expo)', category: 'frontend' },
  { key: 'nextjs', label: 'Next.js', category: 'frontend' },
  { key: 'javascript', label: 'JavaScript', category: 'frontend' },
  { key: 'tailwind', label: 'Tailwind', category: 'frontend' },
  { key: 'html-css', label: 'HTML & CSS', category: 'frontend' },

  { key: 'nodejs', label: 'Node.js', category: 'backend' },
  { key: 'express', label: 'Express', category: 'backend' },
  { key: 'php', label: 'PHP', category: 'backend' },
  { key: 'laravel', label: 'Laravel', category: 'backend' },
  { key: 'csharp', label: 'C#/.NET', category: 'backend' },
  { key: 'socketio', label: 'Socket.io', category: 'backend' },

  { key: 'postgresql', label: 'PostgreSQL', category: 'db' },
  { key: 'supabase', label: 'Supabase', category: 'db' },
  { key: 'sqlite', label: 'SQLite', category: 'db' },
  { key: 'mysql', label: 'MySQL', category: 'db' },

  { key: 'git', label: 'Git/GitHub', category: 'tools' },
  { key: 'github-actions', label: 'GitHub Actions (CI/CD)', category: 'tools' },
  { key: 'docker', label: 'Docker', category: 'tools' },
  { key: 'vitest', label: 'Vitest', category: 'tools' },
  { key: 'figma', label: 'Figma', category: 'tools' },
] as const satisfies readonly Tech[]

// Projects use this type, so a misspelled tech is a compile error.
export type TechKey = (typeof techs)[number]['key']

export function getTech(key: TechKey): Tech {
  // The non-null assertion is safe: TechKey only allows keys that exist above.
  return techs.find((tech) => tech.key === key)!
}

export const skillGroups: { category: TechCategory; heading: Localized }[] = [
  { category: 'frontend', heading: { sv: 'Frontend', en: 'Frontend' } },
  { category: 'backend', heading: { sv: 'Backend', en: 'Backend' } },
  { category: 'db', heading: { sv: 'Databaser', en: 'Databases' } },
  { category: 'tools', heading: { sv: 'Verktyg', en: 'Tools' } },
]
