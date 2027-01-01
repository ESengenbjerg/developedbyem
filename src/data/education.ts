import type { Localized } from '../i18n/language'

export type EducationItem = {
  id: string
  title: Localized
  url?: string
  lines: Localized<string[]>
}

export const education: EducationItem[] = [
  {
    id: 'yrgo',
    title: { sv: 'Webbutvecklare Yrgo', en: 'Web Developer, Yrgo' },
    url: 'https://www.yrgo.se/program/webbutvecklare/',
    lines: {
      sv: [
        'Yrgo, 2025–2027',
        'Yrkesutbildning med fokus på modern webbutveckling, såväl frontend som backend och systemutveckling.',
      ],
      en: [
        'Yrgo, 2025–2027',
        'Vocational programme focused on modern web development, covering frontend, backend and systems development.',
      ],
    },
  },
  {
    id: 'science',
    title: {
      sv: 'Naturvetare med fördjupad matematisk profil',
      en: 'Natural sciences with an advanced mathematics profile',
    },
    lines: {
      sv: ['Gymnasium:\nMatematik A-E', 'Universitet:\n22,5 hp matematik'],
      en: ['Upper secondary:\nMathematics A-E', 'University:\n22.5 ECTS mathematics'],
    },
  },
  {
    id: 'msc',
    title: {
      sv: 'Master of Science i vårdvetenskap',
      en: 'Master of Science in Health Care Sciences',
    },
    lines: {
      sv: ['Göteborgs Universitet - Sahlgrenska Akademin'],
      en: ['University of Gothenburg - Sahlgrenska Academy'],
    },
  },
]
