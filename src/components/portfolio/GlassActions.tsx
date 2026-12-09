import { useSyncExternalStore, type ReactNode } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'

const preference = '(prefers-reduced-transparency: reduce)'
function subscribeToTransparency(update: () => void) {
  const media = window.matchMedia(preference)
  media.addEventListener('change', update)
  return () => media.removeEventListener('change', update)
}
export function useGlassTint() {
  const reduced = useSyncExternalStore(
    subscribeToTransparency,
    () => window.matchMedia(preference).matches,
    () => false
  )
  return reduced ? 1 : 0
}

export function GlassActionRow({
  children,
  columns = 14
}: {
  children: ReactNode
  columns?: number
}) {
  return (
    <div className='action-buttons'>
      <div className='action-grid' aria-hidden='true'>
        {Array.from({ length: columns }, (_, i) => (
          <i key={i} style={{ left: `${((i + 0.5) * 100) / columns}%` }} />
        ))}
        <b />
        <b />
      </div>
      {children}
    </div>
  )
}

const linkIcons = {
  back: 'M20 12H4m7-7-7 7 7 7',
  forward: 'M4 12h16m-7-7 7 7-7 7',
  external: 'M6 18 18 6M6 6h12v12',
  play: 'm7 4 13 8-13 8z'
}

export function GlassLink({
  href,
  label,
  icon = 'forward',
  target
}: {
  href: string
  label: string
  icon?: keyof typeof linkIcons
  target?: '_blank'
}) {
  const mark = (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.7'
      strokeLinejoin='round'
      strokeLinecap='round'
      aria-hidden='true'
    >
      <path d={linkIcons[icon]} />
    </svg>
  )
  return (
    <GlassActionRow columns={6}>
      <GlassButton
        asChild
        size='md'
        tint={useGlassTint()}
        icon={mark}
        iconPosition={icon === 'back' || icon === 'play' ? 'start' : 'end'}
        className='max-sm:!px-3'
      >
        <a href={href} target={target} rel={target ? 'noopener noreferrer' : undefined}>
          {label}
        </a>
      </GlassButton>
    </GlassActionRow>
  )
}
