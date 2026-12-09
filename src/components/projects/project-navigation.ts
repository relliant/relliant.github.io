export function initProjectNavigation() {
  const page = document.querySelector('.project-details-layout')
  if (!page) return

  const compact = page.querySelector<HTMLDetailsElement>('.compact-index')!
  const projectLinks = [...page.querySelectorAll<HTMLAnchorElement>('[data-project-index] a')]
  const filmLinks = [...page.querySelectorAll<HTMLAnchorElement>('.video-index a')]
  const language = document.querySelector<HTMLAnchorElement>(
    'header-component a[aria-label="Switch language"]'
  )
  const entries = [...page.querySelectorAll('.experience-group')].flatMap((group) =>
    [...group.querySelectorAll('.entry')].map((entry, index) => {
      const heading = entry.querySelector<HTMLHeadingElement>('.entry-title')!
      return {
        heading,
        start: index === 0 ? group.querySelector<HTMLHeadingElement>('h2')! : heading,
        gallery: entry.querySelector<HTMLElement>('.film-section')
      }
    })
  )
  if (!entries.length) return

  compact.dataset.enhanced = ''
  compact.addEventListener('click', (event) => {
    const link =
      event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    compact.open = false
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true })
  })
  compact.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !compact.open) return
    compact.open = false
    compact.querySelector('summary')?.focus()
  })

  function highlight(links: HTMLAnchorElement[], id?: string) {
    for (const link of links) {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }

  let projectId: string | undefined
  let galleryId: string | undefined
  let scheduled = false
  function update() {
    scheduled = false
    const line = parseFloat(getComputedStyle(entries[0].heading).scrollMarginTop) + 2
    let current = entries[0]
    for (const entry of entries) {
      if (entry.start.getBoundingClientRect().top > line) break
      current = entry
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2)
      current = entries[entries.length - 1]
    const galleryBox = current.gallery?.getBoundingClientRect()
    const filmId =
      galleryBox && galleryBox.top <= line && galleryBox.bottom > line
        ? current.gallery?.id
        : undefined
    if (projectId !== current.heading.id) {
      projectId = current.heading.id
      highlight(projectLinks, projectId)
    }
    if (galleryId !== filmId) {
      galleryId = filmId
      highlight(filmLinks, galleryId)
    }
    if (language) {
      const target = document.getElementById(location.hash.slice(1))
      const box = target?.getBoundingClientRect()
      const inView = box && box.bottom >= 64 && box.top < window.innerHeight
      const id = inView && target ? target.id : window.scrollY <= 1 ? '' : galleryId || projectId
      const hash = id ? `#${id}` : ''
      if (language.hash !== hash) language.hash = hash
    }
  }
  function schedule() {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(update)
  }
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  window.addEventListener('hashchange', schedule)
  window.addEventListener('pageshow', schedule)
  document.fonts.ready.then(schedule)
}
