import type { Localized } from '../i18n/language'
import type { TechKey } from './tech'

export type Paragraphs = string | string[]

export type ProjectDetails = {
  purpose: Paragraphs
  approach: Paragraphs
  learnings: Paragraphs
  feedback?: Paragraphs
  improvements?: Paragraphs
}

export type ProjectType = 'school' | 'side'
export type ProjectMode = 'individual' | 'pair' | 'group'

export type Project = {
  id: string
  title: string
  type: ProjectType
  mode: ProjectMode
  when: Localized
  duration: Localized
  tech: TechKey[]
  intro: Localized
  details: Localized<ProjectDetails>
  links: {
    website?: string
    github?: string
  }
  note?: Localized
}

// The first project in the list is the one shown when the page loads.
export const projects: Project[] = [
  {
    id: 'dice-30',
    title: 'Dice 30',
    type: 'side',
    mode: 'individual',
    when: { sv: 'Jan 2026', en: 'Jan 2026' },
    duration: { sv: 'Pågående', en: 'Ongoing' },
    tech: ['php', 'javascript', 'html-css', 'sqlite'],
    intro: {
      sv: 'En fullt spelbar webbversion av tärningsspelet Dice 30, byggd som ett eget projekt för att utforska spellogik.',
      en: 'A fully playable web-based version of the game Dice 30, built as a personal project to explore game logic.',
    },
    details: {
      sv: {
        purpose:
          'Fördjupa min förståelse för PHP, spellogik och state-hantering genom att bygga ett komplett spel från grunden.',
        approach:
          'Jag delade upp spelet i tydliga, isolerade delar: tärningsslag, låsning av tärningar, poängregler och framför allt de olika faserna i varje runda. En central utmaning var att skilja det som händer inom en runda - som att slå om de kvarvarande tärningarna - från det tillstånd som markerar att rundan är slut. Då behövde spelet räkna ut summan, avgöra om spelaren nått 30, dela ut eventuella straff, nollställa rundans värden och räkna upp rundräknaren. Genom att modellera spelet som separata faser undvek jag trasslig logik och fick ett förutsägbart flöde. Jag lade också till lagring med SQLite, en dynamisk poängräknare och en topplista. Efter komplexiteten i Yrgopelag blev Dice 30 en fokuserad övning i att bygga ren, testbar logik utan ramverk.',
        learnings:
          'Att strukturera spellogik, state-hantering och poängberäkningar, datalagring samt att planera och genomföra ett eget projekt.',
        improvements:
          'Förbättringar inom tillgänglighet och UX skulle lyfta helhetsupplevelsen. Fortsatt utveckling av ett multiplayer-läge.',
      },
      en: {
        purpose:
          'Deepen my understanding of PHP, game logic and state management by building a complete game from scratch.',
        approach:
          'I broke the game down into clear, isolated components: dice generation, locking mechanics, scoring rules, and most importantly the different phases of each round. A central challenge was separating the actions that happen within a round — such as re-rolling the remaining dice — from the state that marks the end of a round. At that point the game needed to calculate the total, determine whether the player reached 30, apply any penalties, reset round-specific values, and increment the round counter. By modelling the game as distinct phases, I avoided tangled logic and created a predictable flow. I also added persistence with SQLite, a dynamic score calculator, and a high-score list. After the complexity of Yrgopelag, Dice30 became a focused exercise in building clean, testable logic without relying on frameworks.',
        learnings:
          'Structuring game logic, state handling and score calculations, data storage & planning and executing an independent project.',
        improvements:
          'Accessibility and UX refinements would enhance the overall experience. Continued development of a multiplayer mode.',
      },
    },
    links: {},
  },

  {
    id: 'capital-quiz',
    title: 'CapitalQuiz',
    type: 'school',
    mode: 'pair',
    when: { sv: 'April 2026', en: 'April 2026' },
    duration: { sv: '1 vecka', en: '1 week' },
    tech: ['csharp', 'react', 'javascript', 'html-css', 'docker'],
    intro: {
      sv: 'En fullstack-quizapplikation med C#/.NET-backend, Docker-uppsättning och en DevOps-pipeline för driftsättning, tillsammans med en React-frontend. Jag ansvarade för backend-arkitektur, API-design och allt DevOps-arbete, medan min projektpartner fokuserade på spelsidan och poänghanteringen i klienten.',
      en: 'A fullstack quiz application built with a C#/.NET backend, Docker setup and a DevOps pipeline for deployment, together with a React frontend. I was responsible for backend architecture, API design and all DevOps work, while my project partner focused on the game page and client-side score handling.',
    },
    details: {
      sv: {
        purpose:
          'Skapa ett C#/.NET-projekt som visade objektorienterad struktur, API-design och praktisk backendutveckling. I stället för att bygga ett konsolspel som uppgiften föreslog ville vi utforska hur en C#-backend kunde kombineras med ett modernt webbgränssnitt och driftsättas som en fullstack-applikation.',
        approach:
          'Vi byggde en C#/.NET-backend med modeller, services och ett webb-API som hanterade quizlogik, topplista och dataflöde. För att göra projektet tillgängligt på webben i stället för bara i en konsol skapade vi en enkel React-frontend och kopplade den till API:et. Jag satte upp Docker-containrar för både backend och frontend, skrev Dockerfilen och konfigurerade en enkel DevOps-pipeline för att bygga och driftsätta applikationen. Det gjorde att vi kunde paketera systemet konsekvent och driftsätta det som ett sammanhållet fullstack-projekt.',
        learnings:
          'Praktisk erfarenhet av C#/.NET-struktur och API-design, min första erfarenhet av Docker och att skriva Dockerfiler, containerbaserad driftsättning och hur man kopplar en typad backend till ett modernt React-gränssnitt. Jag fick också en god förståelse för DevOps-flöden och hur backend och frontend faktiskt samverkar i en driftsatt miljö.',
        feedback:
          'Fick beröm för att vi tog uppgiften längre än en konsolapplikation och i stället byggde en fullstack-lösning med bra struktur, fungerande API-endpoints och en fungerande pipeline för driftsättning.',
        improvements:
          'Lägga till beständig lagring, bygga ut quizlogiken med svårighetsnivåer och utforska snabbare hosting för att minska fördröjningen vid kallstart och förbättra den övergripande UX:en.',
      },
      en: {
        purpose:
          'Create a C#/.NET project that demonstrated object-oriented structure, API design and practical backend development. Instead of building a console-based game as suggested in the assignment, we wanted to explore how a C# backend could be combined with a modern web interface and deployed as a fullstack application.',
        approach:
          'We built a C#/.NET backend with models, services and a web API that handled the quiz logic, highscore and data flow. To make the project accessible on the web rather than only in a console environment, we created a simple React frontend and connected it to the API. I set up Docker containers for both backend and frontend, wrote the Dockerfile, and configured a simple DevOps pipeline to build and deploy the application. This allowed us to package the system consistently and deploy it as a unified fullstack project.',
        learnings:
          'Practical experience with C#/.NET structure, API design, first experience of Docker and Dockerfile creation, container-based deployment, and how to connect a typed backend with a modern React interface. I also gained a great understanding of DevOps workflows and how backend and frontend actually interact in a deployed environment.',
        feedback:
          'Praised for taking the assignment beyond a console application and instead building a fullstack solution with great structure, working API endpoints and a functional deployment pipeline.',
        improvements:
          'Adding persistent storage, expanding the quiz logic with difficulty levels, and exploring faster hosting options to reduce container cold-start delays and improve overall UX.',
      },
    },
    links: {
      github: 'https://github.com/ESengenbjerg/CapitalQuiz.git',
      website: 'https://capitalquiz2.onrender.com',
    },
    note: {
      sv: '* Körs på en gratisnivå, vilket kan ge en kort fördröjning vid första laddningen på grund av kallstart.',
      en: '* Hosted on a free tier, which may cause a short delay on first load due to container cold start.',
    },
  },

  {
    id: 'yrgopelag',
    title: 'Yrgopelag',
    type: 'school',
    mode: 'individual',
    when: { sv: 'Dec 2025 - Jan 2026', en: 'Dec 2025 - Jan 2026' },
    duration: { sv: '4 veckor', en: '4 weeks' },
    tech: ['php', 'javascript', 'html-css', 'sqlite'],
    intro: {
      sv: 'En interaktiv bokningsapplikation för en fiktiv ö-resort, byggd i ett lekfullt Super Mario-universum.',
      en: 'An interactive booking application for the fictional island resort, built in a playful Super Mario-universe.',
    },
    details: {
      sv: {
        purpose:
          'Utveckla ett komplett hotellbokningssystem med PHP, SQL och Centralbankens API, inklusive hotellregistrering, bokningsflöde med överföringskoder, lagring i databas och obligatoriska funktioner.',
        approach: [
          'Jag angrep projektet som ett litet affärssystem snarare än en skoluppgift. Jag byggde ett adminflöde där administratörer kunde skapa konton med hashade lösenord, logga in och byta inloggningsuppgifter. Alla administratörer hade samma behörighetsnivå, men jag lade till ett extra säkerhetslager: en masterkod lagrad i .env, som krävdes för adminåtgärder och ekonomiska beslut. Målet var att minska två realistiska risker - att hashade lösenord knäcks vid ett dataintrång och att en administratör lämnar en aktiv session öppen.',
          'Jag fokuserade också mycket på dynamisk UX: priser och rabatter visades utifrån livedata från databasen, och jag byggde en dynamisk totalprisräknare som tog hänsyn till vald tjänst, datum (antal hotellnätter) och tillämplig rabattlogik. Den klickbara tillgänglighetskalendern var helt synkroniserad med bokningsformuläret. Projektet väckte mitt intresse för systemdesign, säkerhet och att bygga robusta adminflöden med många rörliga delar.',
        ],
        learnings:
          'Att hantera komplexitet, API-integration och datavalidering, databasdesign och dynamisk rendering, säkerhet och att strukturera större kodbaser.',
        feedback:
          'Fick erkännande för stark struktur, dynamisk implementation och gedigen databasdesign.',
        improvements:
          'En utbyggd admin-dashboard med rumshantering, rabattinställningar och beläggningsstatistik skulle stärka systemet.',
      },
      en: {
        purpose:
          'Develop a complete hotel booking system using PHP, SQL and the Central Bank API, including hotel registration, booking flow with transfer codes, database storage and required feature sets.',
        approach: [
          'I approached the project as a small business system rather than a school assignment. I built an admin flow where administrators could create accounts with hashed passwords, log in, and change their credentials. All admins shared the same permission level, but I added an extra security layer: a master code stored in .env, required for actions involving admin operations and financial decisions. The goal was to reduce two realistic risks — hashed passwords being cracked in a database breach, and an admin leaving an active session open. ',
          'I also focused heavily on dynamic UX: prices and discounts were presented based on live data from the database, and I built a dynamic total-price calculator that considered the selected service, date (number of hotel nights), and applicable discount logic. The clickable availability calendar was fully synchronized with the booking form. The project sparked my interest in system design, security, and building robust admin workflows with many moving parts.',
        ],
        learnings:
          'Complexity management, API integration and data validation, database design and dynamic rendering, security and structuring larger codebases.',
        feedback:
          'Recognized for strong structure, dynamic implementation and solid database design.',
        improvements:
          'An expanded admin dashboard with room management, discount controls and occupancy insights would strengthen the system.',
      },
    },
    links: {
      github: 'https://github.com/ESengenbjerg/yrgopelag.git',
    },
  },
]
