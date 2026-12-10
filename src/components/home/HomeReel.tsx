import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'

import type { PortfolioLanguage } from '../../portfolio-types'
import { FilmButton } from './HomeGlass'

interface ReelClip {
  id: string
  label: string
  note: string
  tone: 'jade' | 'iris' | 'amber'
  title: string
  caption: string
  poster: string
  aspectRatio?: number
  src: string
  href: string
}

interface Props {
  clips: ReelClip[]
  heading: string
  lang: PortfolioLanguage
}

export default function HomeReel({ clips, heading, lang }: Props) {
  const zh = lang === 'zh'
  const [enhanced, setEnhanced] = useState(false)
  const [selected, setSelected] = useState(0)
  const [showPlayer, setShowPlayer] = useState(false)
  const [failed, setFailed] = useState(false)
  const player = useRef<HTMLVideoElement>(null)
  const launch = useRef<HTMLButtonElement>(null)
  useEffect(() => setEnhanced(true), [])
  const clip = clips[selected]
  if (!clip) return null

  function resetPlayer() {
    const video = player.current
    if (video) {
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
    setShowPlayer(false)
    setFailed(false)
  }
  function choose(index: number) {
    if (index === selected) return
    resetPlayer()
    setSelected(index)
  }
  function play() {
    // Keep play() inside the visitor's activation, including on mobile Safari.
    flushSync(() => setShowPlayer(true))
    const video = player.current
    if (!video) return
    video.focus({ preventScroll: true })
    void video.play().catch((error: unknown) => {
      if (player.current !== video) return
      if (error instanceof DOMException && ['AbortError', 'NotAllowedError'].includes(error.name))
        return
      setFailed(true)
    })
  }
  function close() {
    flushSync(resetPlayer)
    launch.current?.focus({ preventScroll: true })
  }

  const playLabel = enhanced ? (zh ? '播放' : 'Play') : zh ? '查看录像' : 'View video'
  const cover = (
    <>
      <img src={clip.poster} alt='' width={1000} height={562} fetchPriority='high' />
      <span className='reel-play'>
        <FilmButton label={playLabel} />
      </span>
    </>
  )

  return (
    <section className='home-reel' data-tone={clip.tone} aria-labelledby='reel-heading'>
      <header className='reel-header'>
        <h2 id='reel-heading'>
          <svg
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.6'
            aria-hidden='true'
          >
            <rect x='2.5' y='4.5' width='19' height='15' rx='3' />
            <path d='M6.5 5v14M17.5 5v14M3 9h3m-3 6h3m12-6h3m-3 6h3' />
          </svg>
          {heading}
        </h2>
        <a className='hero-film text-link' href={clip.href}>
          {zh ? '项目与录像' : 'Project and videos'} <span aria-hidden='true'>→</span>
        </a>
      </header>
      <div
        className='reel-deck'
        data-playing={showPlayer || undefined}
        style={{ '--reel-aspect': clip.aspectRatio } as CSSProperties}
      >
        <div className='reel-screen' id='reel-screen'>
          {showPlayer ? (
            <video
              ref={player}
              className='reel-frame'
              src={clip.src}
              poster={clip.poster}
              playsInline
              controls
              preload='none'
              tabIndex={0}
              aria-labelledby='reel-title'
              aria-describedby='reel-description'
              onError={(event) => {
                if (event.currentTarget.hasAttribute('src')) setFailed(true)
              }}
            />
          ) : enhanced ? (
            <button
              ref={launch}
              className='reel-frame reel-launch'
              type='button'
              onClick={play}
              aria-label={`${playLabel} · ${clip.title}`}
              aria-describedby='reel-description'
            >
              {cover}
            </button>
          ) : (
            <a
              className='reel-frame reel-launch'
              href={clip.href}
              aria-label={`${playLabel} · ${clip.title}`}
              aria-describedby='reel-description'
            >
              {cover}
            </a>
          )}
          <div className='reel-caption'>
            <strong id='reel-title' aria-live='polite' aria-atomic='true'>
              {clip.title}
            </strong>
            {showPlayer && (
              <button className='text-link' type='button' onClick={close}>
                {zh ? '收起播放器' : 'Close player'}
              </button>
            )}
          </div>
          <p id='reel-description' className='reel-description'>
            {clip.caption}
          </p>
          {failed && (
            <p role='status' className='reel-error'>
              {zh ? '播放器未能载入。' : 'The player could not load. '}
              <a href={clip.src}>{zh ? '打开 MP4' : 'Open MP4'}</a>
            </p>
          )}
        </div>
        <div className='reel-playlist' role='group' aria-label={zh ? '选择演示' : 'Choose a demo'}>
          <div className='reel-list-label' aria-hidden='true'>
            <span>{zh ? '播放列表' : 'Playlist'}</span>
            <span>
              {selected + 1} / {clips.length}
            </span>
          </div>
          {clips.map((item, index) => {
            const summary = (
              <>
                <img src={item.poster} alt='' width={68} height={44} />
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.note}</small>
                </span>
              </>
            )
            return enhanced ? (
              <button
                key={item.id}
                type='button'
                className='reel-choice'
                aria-pressed={index === selected}
                aria-controls='reel-screen'
                onClick={() => choose(index)}
              >
                {summary}
              </button>
            ) : (
              <a
                key={item.id}
                className='reel-choice'
                href={item.href}
                data-initial={index === selected || undefined}
              >
                {summary}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
