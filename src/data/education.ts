export type EducationItem = {
  title: string
  url?: string
  lines: string[]
}

export const education: EducationItem[] = [
  {
    title: 'Webbutvecklare Yrgo',
    url: 'https://www.yrgo.se/program/webbutvecklare/',
    lines: [
      'Yrgo, 2025 - pågående',
      'Yrkesutbildning med fokus på modern webbutveckling, såväl frontend som backend och systemutveckling.',
    ],
  },
  {
    title: 'Naturvetare med fördjupad matematisk profil',
    lines: ['Gymnasium: Matematik A-E', 'Universitet: 22,5 hp matematik'],
  },
  {
    title: 'Master of Science i vårdvetenskap',
    lines: ['Göteborgs Universitet - Sahlgrenska Akademin'],
  },
]
