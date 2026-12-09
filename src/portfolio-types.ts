import type { ImageMetadata } from 'astro'

export type PortfolioLanguage = 'en' | 'zh'

export interface PortfolioGroup {
  id: string
  label: string
  organization?: string
  period?: string
  supplementary?: boolean
  items: PortfolioProject[]
}

export interface PortfolioProject {
  id: string
  title: string
  date?: string
  featuredFilmProjectId?: string
  background?: string
  summary: string
  detail: (string | { label: string; text: string })[]
  result?: string
  links: { label: string; href: string; kind?: 'demo' }[]
  publication?: { title: string; status: string; cover?: ImageMetadata }
}
