import type { Localized } from '../i18n/language'

export type TimelineItem = {
  id: string
  icon: 'code' | 'care' | 'study' | 'graduation' | 'science'
  title: Localized
  organisation?: Localized
  // Makes the organisation name a link.
  url?: string
  // Only the items that matter for the career story carry years.
  period?: Localized
  lines?: Localized<string[]>
  tags?: Localized<string[]>
}

// Newest first.
export const timeline: TimelineItem[] = [
  {
    id: 'itiden',
    icon: 'code',
    title: { sv: 'Praktikant - Fullstack developer', en: 'Intern - Fullstack developer' },
    organisation: { sv: 'Itiden', en: 'Itiden' },
    period: { sv: 'Nov 2026 - maj 2027', en: 'Nov 2026 - May 2027' },
    lines: {
      sv: ['LIA inom ramen för utbildningen på Yrgo.'],
      en: ['Internship as part of the Yrgo programme.'],
    },
    url: 'https://www.itiden.se/',
  },
  {
    id: 'yrgo',
    icon: 'study',
    title: { sv: 'Webbutvecklare', en: 'Web Developer' },
    organisation: { sv: 'Yrgo', en: 'Yrgo' },
    period: { sv: '2025 - 2027', en: '2025 - 2027' },
    lines: {
      sv: [
        'Yrkesutbildning med fokus på modern webbutveckling, såväl frontend som backend och systemutveckling.',
      ],
      en: [
        'Vocational programme focused on modern web development, covering frontend, backend and systems development.',
      ],
    },
    url: 'https://www.yrgo.se/program/webbutvecklare/',
  },
  {
    id: 'nurse',
    icon: 'care',
    title: { sv: 'Anestesisjuksköterska', en: 'Anaesthesia nurse' },
    organisation: { sv: 'Offentlig och privat sektor', en: 'Public and private healthcare' },
    period: { sv: 'Jun 2015 - nu', en: 'Jun 2015 - present' },
    lines: {
      sv: [
        'Tio år i komplex, högspecialiserad vård inom både regioner och privat sektor, som anställd och som konsult.',
        'Som frilansande konsult har jag medverkat i att starta upp kliniker: inköp, installation och driftsättning av medicinteknisk utrustning, planering av drift, logistik och materialflöden, samt delat personal- och ekonomiskt ansvar. Van att snabbt sätta mig in i nya verksamheter och arbeta självständigt i högt tempo.',
      ],
      en: [
        'Ten years in complex, high specialised care in both public and private healthcare, as an employee and as a consultant.',
        'As a freelance consultant I started up clinics: purchasing, installing and commissioning medical equipment, planning operations, logistics and material flows, with shared responsibility for staff and budget. Used to getting up to speed quickly in new organisations and working independently at a fast pace.',
      ],
    },
    tags: {
      sv: ['Medicinteknik', 'Läkemedelsförsörjning', 'Arbetsledning', 'HLR-instruktör'],
      en: ['Medical technology', 'Medication supply', 'Team leadership', 'CPR instructor'],
    },
  },
  {
    id: 'msc',
    icon: 'graduation',
    title: {
      sv: 'Master of Science i vårdvetenskap',
      en: 'Master of Science in Health Care Sciences',
    },
    organisation: {
      sv: 'Göteborgs Universitet - Sahlgrenska Akademin',
      en: 'University of Gothenburg - Sahlgrenska Academy',
    },
  },
  {
    id: 'science',
    icon: 'science',
    title: {
      sv: 'Naturvetare med fördjupad matematisk profil',
      en: 'Natural sciences with an advanced mathematics profile',
    },
    lines: {
      sv: ['Gymnasium:\nMatematik A-E', 'Universitet:\n22,5 hp matematik'],
      en: ['Upper secondary:\nMathematics A-E', 'University:\n22.5 ECTS mathematics'],
    },
  },
]
