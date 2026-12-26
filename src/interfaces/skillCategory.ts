export type Workplace = 'school' | 'terraindex' | 'dots-development' | 'website' | 'earlier'

export interface Skill {
  name: string
  usedAt: Workplace[]
}

export interface SkillCategory {
  id: string
  title: string
  items: Skill[]
}
