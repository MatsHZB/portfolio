import type { SkillCategory } from '@/interfaces/skillCategory'

export const skills: SkillCategory[] = [
  {
    id: 'talen',
    title: 'Programmeertalen',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'C#', 'Java', 'SQL'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks en tools',
    items: [
      'Vue 3',
      'Vite',
      'Sass / SCSS',
      'Jest / Vitest',
      'Git / GitHub',
      '.NET',
      'Spring Boot',
      'MySQL',
    ],
  },
  {
    id: 'methodieken',
    title: 'Methodieken',
    items: [
      'Scrum',
      'DevOps',
      'CI/CD',
      'Objectgeoriënteerd programmeren',
      'Ontwerppatronen',
      'SOLID-principes',
    ],
  },
]
