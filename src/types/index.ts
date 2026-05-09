export type Difficulty = 'beginner' | 'intermediate' | 'advanced'
export type Category = 'language' | 'framework' | 'tool' | 'concept' | 'database'
export type ResourceType = 'book' | 'video' | 'docs' | 'cheatsheet' | 'course' | 'tool'

export interface RoadmapStep {
  id: string
  title: string
  description: string
  topics: string[]
  resources: Resource[]
  difficulty: Difficulty
  estimatedWeeks: number
  completed?: boolean
}

export interface Resource {
  id: string
  title: string
  url: string
  type: ResourceType
  free: boolean
  description?: string
  author?: string
  rating?: number
}

export interface Language {
  slug: string
  name: string
  tagline: string
  description: string
  category: Category
  difficulty: Difficulty
  color: string
  icon: string
  tags: string[]
  useCases: string[]
  prerequisites: string[]
  steps: RoadmapStep[]
  totalWeeks: number
  popularProjects: string[]
  cheatsheetUrl?: string
  docsUrl: string
  repoUrl?: string
}

export interface CheatSheet {
  id: string
  language: string
  slug: string
  sections: CheatSheetSection[]
}

export interface CheatSheetSection {
  title: string
  items: CheatSheetItem[]
}

export interface CheatSheetItem {
  label: string
  code: string
  description?: string
}
