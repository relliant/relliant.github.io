import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionRow, useGlassTint } from '@/components/portfolio/GlassActions'

import type { PortfolioLanguage } from '../../portfolio-types'

interface ActionProps {
  projects: string
  contact: string
  moreAbout: string
  aboutHref: string
}

export function HomeActions({ projects, contact, moreAbout, aboutHref }: ActionProps) {
  const tint = useGlassTint()
  return (
    <div className='actions'>
      <GlassActionRow>
        <GlassButton
          asChild
          size='md'
          className='max-sm:!px-3'
          tint={tint}
          icon={
            <svg
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.7'
              aria-hidden='true'
            >
              <path d='M12 4v15m-6-6 6 6 6-6' />
            </svg>
          }
        >
          <a href='#projects-title'>{projects}</a>
        </GlassButton>
        <GlassButton
          asChild
          size='md'
          className='max-sm:!px-3'
          tint={tint}
          iconPosition='start'
          icon={
            <svg
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.7'
              aria-hidden='true'
            >
              <rect x='2.5' y='5' width='19' height='14' rx='2.5' />
              <path d='m3.5 6 8.5 7 8.5-7' />
            </svg>
          }
        >
          <a href={`${aboutHref}#social-networks`}>{contact}</a>
        </GlassButton>
        <GlassButton
          asChild
          size='md'
          className='max-sm:!px-3'
          tint={tint}
          iconPosition='start'
          icon={
            <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
              <path d='M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54l-.02-2.07c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.63-1.24-1.63-1.02-.7.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.41.1-2.95 0 0 .94-.3 3.06 1.14a10.7 10.7 0 0 1 5.57 0c2.12-1.44 3.06-1.14 3.06-1.14.6 1.54.22 2.67.11 2.95.71.78 1.14 1.78 1.14 3 0 4.28-2.61 5.22-5.1 5.5.4.35.76 1.02.76 2.07l-.02 3.05c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z' />
            </svg>
          }
        >
          <a href='https://github.com/relliant'>GitHub</a>
        </GlassButton>
      </GlassActionRow>
      <a className='text-link' href={aboutHref}>
        {moreAbout} <span aria-hidden='true'>→</span>
      </a>
    </div>
  )
}

export function ProjectFilters({
  lang,
  listId,
  counts
}: {
  lang: PortfolioLanguage
  listId: string
  counts: { all: number; films: number; demo: number }
}) {
  const tint = useGlassTint()
  const zh = lang === 'zh'
  const options = [
    ['all', zh ? '全部' : 'All'],
    ['films', zh ? '有录像' : 'With video'],
    ['demo', zh ? '在线演示' : 'Online demos']
  ] as const
  return (
    <fieldset className='project-filter' data-pagefind-ignore=''>
      <legend className='sr-only'>{zh ? '筛选补充作品' : 'Filter additional projects'}</legend>
      <GlassActionRow>
        {options.map(([value, label]) => (
          <span className='filter-option' key={value}>
            <input
              className='sr-only'
              type='radio'
              name={`${listId}-filter`}
              value={value}
              id={`${listId}-${value}`}
              defaultChecked={value === 'all'}
              aria-controls={listId}
            />
            <GlassButton asChild size='md' tint={tint}>
              <label htmlFor={`${listId}-${value}`}>
                <span className='filter-mark' aria-hidden='true' />
                {label}
                <span className='filter-count'>{counts[value]}</span>
              </label>
            </GlassButton>
          </span>
        ))}
      </GlassActionRow>
    </fieldset>
  )
}

export function FilmButton({ label }: { label: string }) {
  return (
    <GlassButton
      asChild
      size='md'
      tint={useGlassTint()}
      iconPosition='start'
      icon={
        <svg
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.7'
          aria-hidden='true'
        >
          <path d='M6 5.5c0-1.3 1.45-2.1 2.55-1.4l11 6.5a1.64 1.64 0 0 1 0 2.8l-11 6.5C7.45 20.6 6 19.8 6 18.5z' />
        </svg>
      }
    >
      <span aria-hidden='true'>{label}</span>
    </GlassButton>
  )
}
