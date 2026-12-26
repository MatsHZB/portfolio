import type { Project } from '@/interfaces/project'

export const projects: Project[] = [
  {
    id: 'wissel-ov',
    title: 'Wissel OV',
    technologies: [],
    description: 'Rustige reisplanner voor het OV in Nederland',
    details:
      'Een reisapp voor bus, tram, metro en trein in heel Nederland, die ik samen met Joost Hagendoorn bouw. Je ziet meteen wanneer je weg moet. Rijdt je trein niet of ontbreken de actuele tijden, dan zegt de app dat gewoon. Geen account en geen advertenties. De app is in test op iPhone. Vanaf 11 januari 2027 reizen testers er een paar weken mee.',
    picture: {
      url: '/images/wissel-ov.webp',
      sourceSet: '/images/wissel-ov-small.webp 1000w, /images/wissel-ov.webp 2000w',
    },
    imageDescription: 'Website van Wissel OV met een iPhone waarop een reis live wordt gevolgd',
    imageWidth: 2000,
    imageHeight: 1250,
    githubUrl: null,
    demoUrl: 'https://wisselov.nl',
  },
  {
    id: 'dots-development',
    title: 'Dots Development',
    technologies: ['Lua', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    description: 'FiveM-scripts voor de community',
    details:
      'Wat begon als eigen hulpmiddelen voor onze servers, wordt nu openbaar gedeeld: gratis op GitHub en betaald via een eigen webwinkel. De nadruk ligt op prestaties, stabiliteit en functies die servereigenaren echt gebruiken. Elke versie is getest en gedocumenteerd.',
    picture: {
      url: '/images/dots-development-logo@2x.webp',
      sourceSet:
        '/images/dots-development-logo.webp 750w, /images/dots-development-logo@2x.webp 1500w',
    },
    imageDescription: 'Logo van Dots Development: een blad van witte stippen op zwart',
    imageWidth: 1500,
    imageHeight: 1500,
    githubUrl: 'https://github.com/DotsDevelopment',
    demoUrl: null,
  },
  {
    id: 'portfolio',
    title: 'Deze website',
    technologies: ['Vue 3', 'TypeScript', 'Sass', 'GSAP', 'Lenis'],
    description: 'Mijn portfolio, gebouwd rond vier letters',
    details:
      'Je komt binnen door mijn voornaam. In de letters rijden treinen, een knipoog naar Wissel OV. Je vliegt door de A naar mijn werk, en hoe sneller je scrolt, hoe harder ze rijden.',
    picture: {
      url: '/images/portfolio.webp',
      sourceSet: '/images/portfolio-small.webp 1000w, /images/portfolio.webp 2000w',
    },
    lightThemePicture: {
      url: '/images/portfolio-light.webp',
      sourceSet: '/images/portfolio-light-small.webp 1000w, /images/portfolio-light.webp 2000w',
    },
    imageDescription:
      'Openingsscherm van deze website met rijdende treinen in de letters van de naam Mats',
    imageWidth: 2000,
    imageHeight: 1250,
    githubUrl: 'https://github.com/MatsHZB/portfolio',
    demoUrl: null,
  },
]
