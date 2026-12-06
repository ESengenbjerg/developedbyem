// - `key` is also used as a CSS class (see .html, .php, ... in style.css),
//   which controls the pill's opacity.
// - `category` is also a CSS class (.frontend, .backend, .db, .tools),
//   which controls the pill's colour.

export type TechCategory = 'frontend' | 'backend' | 'db' | 'tools'

export type Tech = {
  key: string
  label: string
  category: TechCategory
}

export const techs = [
  { key: 'html', label: 'HTML', category: 'frontend' },
  { key: 'css', label: 'CSS', category: 'frontend' },
  { key: 'javascript', label: 'JavaScript', category: 'frontend' },
  { key: 'typescript', label: 'TypeScript', category: 'frontend' },
  { key: 'react', label: 'React', category: 'frontend' },
  { key: 'tailwind', label: 'Tailwind', category: 'frontend' },

  { key: 'php', label: 'PHP', category: 'backend' },
  { key: 'csharp', label: 'C#', category: 'backend' },
  { key: 'nodejs', label: 'Node.js', category: 'backend' },
  { key: 'express', label: 'Express', category: 'backend' },
  { key: 'laravel', label: 'Laravel', category: 'backend' },
  { key: 'python', label: 'Python', category: 'backend' },

  { key: 'sqlite', label: 'SQLite', category: 'db' },
  { key: 'mysql', label: 'MySQL', category: 'db' },
  { key: 'mongodb', label: 'MongoDB', category: 'db' },
  { key: 'postgresql', label: 'PostgreSQL', category: 'db' },

  { key: 'git', label: 'Git/GitHub', category: 'tools' },
  { key: 'vscode', label: 'VSCode', category: 'tools' },
  { key: 'rider', label: 'Rider', category: 'tools' },
  { key: 'figma', label: 'Figma', category: 'tools' },
  { key: 'docker', label: 'Docker', category: 'tools' },
  { key: 'devops-pipeline', label: 'DevOps-pipeline', category: 'tools' },
] as const satisfies readonly Tech[]

// Projects use this type, so a misspelled tech is a compile error.
export type TechKey = (typeof techs)[number]['key']

export function getTech(key: TechKey): Tech {
  // The non-null assertion is safe: TechKey only allows keys that exist above.
  return techs.find((tech) => tech.key === key)!
}

export const skillGroups: { category: TechCategory; heading: string }[] = [
  { category: 'frontend', heading: 'Frontend' },
  { category: 'backend', heading: 'Backend' },
  { category: 'db', heading: 'Databaser' },
  { category: 'tools', heading: 'Verktyg' },
]
