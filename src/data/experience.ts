import type { Localized } from '../i18n/language'

export type ExperienceItem = {
  id: string
  role: Localized
  organisation: Localized
  period: Localized
  lines: Localized<string[]>
  link?: { url: string; label: Localized }
}

export const experience: ExperienceItem[] = [
  {
    id: 'itiden',
    role: { sv: 'Praktikant - Fullstack developer', en: 'Intern - Fullstack developer' },
    organisation: { sv: 'Itiden', en: 'Itiden' },
    period: { sv: 'Nov 2026 - maj 2027', en: 'Nov 2026 - May 2027' },
    lines: {
      sv: ['LIA inom ramen för utbildningen på Yrgo.'],
      en: ['Internship as part of the Yrgo programme.'],
    },
    link: {
      url: 'https://www.itiden.se/',
      label: { sv: 'Itiden', en: 'Itiden' },
    },
  },
  {
    id: 'nurse',
    role: { sv: 'Anestesisjuksköterska', en: 'Anaesthesia nurse' },
    organisation: { sv: 'Offentlig och privat sektor', en: 'Public and private healthcare' },
    period: { sv: 'Jun 2015 - nu', en: 'Jun 2015 - present' },
    lines: {
      sv: [
        'Tio år i komplex, högspecialiserad vård inom både regioner och privat sektor, som anställd och som konsult.',
        'Som frilansande konsult har jag medverkat i att starta upp kliniker: inköp, installation och driftsättning av medicinteknisk utrustning, planering av drift, logistik och materialflöden, samt delat personal- och ekonomiskt ansvar. Van att snabbt sätta mig in i nya verksamheter och arbeta självständigt i högt tempo.',
        'Ansvarsområden: medicinteknik, läkemedelsförsörjning, arbetsledning och instruktör i hjärt-lungräddning.',
      ],
      en: [
        'Ten years in complex, high specialised care in both public and private healthcare, as an employee and as a consultant.',
        'As a freelance consultant I started up clinics: purchasing, installing and commissioning medical equipment, planning operations, logistics and material flows, with shared responsibility for staff and budget. Used to getting up to speed quickly in new organisations and working independently at a fast pace.',
        'Areas of responsibility: medical technology, medication supply, team leadership and CPR instructor.',
      ],
    },
  },
]
