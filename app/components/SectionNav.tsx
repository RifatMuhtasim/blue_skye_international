import { useEffect, useState, type MouseEvent } from 'react'

export type SectionLink = { id: string; label: string }

/**
 * Sticky in-page navigation for long pages. Highlights the section currently in view.
 * Works without JavaScript as plain anchor links.
 */
export function SectionNav({ links, cta }: { links: SectionLink[]; cta?: { href: string; label: string } }) {
  const [active, setActive] = useState<string>()

  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('nav[aria-label="On this page"]')
    let frame = 0
    // The active section is the last one whose top has passed just below the sticky nav.
    const update = () => {
      frame = 0
      const line = (nav?.getBoundingClientRect().bottom ?? 0) + 120
      let current: string | undefined
      for (const l of links) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top <= line) current = l.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [links])

  // Scroll ourselves rather than letting a hash change reach the router, whose scroll
  // restoration would otherwise override the jump.
  const jump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ block: 'start' })
    history.replaceState(history.state, '', `#${id}`)
    if (links.some((l) => l.id === id)) setActive(id)
    target.querySelector<HTMLElement>('h2')?.setAttribute('tabindex', '-1')
    target.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
  }

  return (
    <nav
      aria-label="On this page"
      // Sticks directly under the 64px site header, so header and menu read as one bar.
      className="sticky top-16 z-30 border-b border-line bg-navy-900/85 backdrop-blur-xl"
    >
      <div className="container-page flex items-center justify-between gap-6">
        <ul className="-mx-3 flex min-w-0 snap-x overflow-x-auto [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,#000_82%,transparent)] [&::-webkit-scrollbar]:hidden">
          {links.map((l) => {
            const isActive = active === l.id
            return (
              <li key={l.id} className="snap-start">
                <a
                  href={`#${l.id}`}
                  onClick={(e) => jump(e, l.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative block px-3 py-3.5 text-[0.875rem] font-medium whitespace-nowrap transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:transition-colors ${
                    isActive ? 'text-heading after:bg-sky-brand' : 'text-muted after:bg-transparent hover:text-heading'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>
        {cta && (
          <a href={cta.href} onClick={(e) => jump(e, cta.href.slice(1))} className="btn-primary hidden min-h-10 shrink-0 px-5 text-sm md:inline-flex">
            {cta.label}
          </a>
        )}
      </div>
    </nav>
  )
}
