import type { SkillCategory, Workplace } from '@/interfaces/skillCategory'

export const workplaces: { id: Workplace; label: string }[] = [
  { id: 'school', label: 'School' },
  { id: 'terraindex', label: 'Terraindex' },
  { id: 'dots-development', label: 'Dots Development' },
  { id: 'website', label: 'Deze website' },
  { id: 'earlier', label: 'Eerder geleerd' },
]

export const skills: SkillCategory[] = [
  {
    id: 'talen',
    title: 'Programmeertalen',
    items: [
      { name: 'C#', usedAt: ['school', 'terraindex'] },
      { name: 'Java', usedAt: ['earlier'] },
      { name: 'JavaScript', usedAt: ['dots-development'] },
      { name: 'TypeScript', usedAt: ['terraindex', 'website'] },
      { name: 'HTML', usedAt: ['dots-development', 'website'] },
      { name: 'CSS', usedAt: ['dots-development', 'website'] },
      { name: 'SQL', usedAt: ['terraindex', 'dots-development'] },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks en tools',
    items: [
      { name: '.NET', usedAt: ['school'] },
      { name: 'Spring Boot', usedAt: ['earlier'] },
      { name: 'Vue 3', usedAt: ['terraindex', 'website'] },
      { name: 'Sass', usedAt: ['website'] },
      { name: 'Git', usedAt: ['school', 'terraindex', 'dots-development', 'website'] },
      { name: 'GitHub', usedAt: ['school', 'dots-development', 'website'] },
      { name: 'Jest', usedAt: ['earlier'] },
      { name: 'Vitest', usedAt: ['earlier'] },
      { name: 'MySQL', usedAt: ['dots-development'] },
    ],
  },
  {
    id: 'methodieken',
    title: 'Methodieken',
    items: [
      { name: 'Scrum', usedAt: ['school', 'terraindex'] },
      { name: 'DevOps', usedAt: ['terraindex'] },
      { name: 'CI/CD', usedAt: ['school', 'terraindex'] },
      { name: 'Objectgeoriënteerd programmeren', usedAt: ['school', 'terraindex'] },
      { name: 'Ontwerppatronen', usedAt: ['school', 'terraindex'] },
      { name: 'SOLID', usedAt: ['school', 'terraindex'] },
    ],
  },
]
