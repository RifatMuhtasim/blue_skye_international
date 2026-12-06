import { useEffect } from 'react'
import { useLocation } from 'react-router'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Client-only helpers for the decorative motion. Renders nothing.
 *  1. Pauses the home banner grid once it's off-screen, and all decorative motion in hidden tabs.
 *  2. Counts numbers marked `data-count` up from zero when they first scroll into view. The
 *     server markup already holds the final value, so SEO, no-JS and reduced motion see it as is.
 *  3. On desktop pointers, feeds the page grid spotlight its position (one rAF-throttled listener).
 */
export function MotionController() {
  const { pathname } = useLocation()

  // 1 + 2: re-scan after every navigation (the banner grid is home-only; counters vary by route).
  useEffect(() => {
    const pauser = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute('data-motion-paused', !e.isIntersecting)
    })
    document.querySelectorAll('.grid-backdrop').forEach((g) => pauser.observe(g))

    let counter: IntersectionObserver | undefined
    if (!reducedMotion()) {
      counter = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            counter?.unobserve(e.target)
            countUp(e.target as HTMLElement)
          }
        },
        { threshold: 0.6 },
      )
      document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => counter?.observe(el))
    }
    return () => {
      pauser.disconnect()
      counter?.disconnect()
    }
  }, [pathname])

  // 1 + 3
  useEffect(() => {
    const root = document.documentElement
    const onVisibility = () => root.toggleAttribute('data-motion-hidden', document.hidden)
    document.addEventListener('visibilitychange', onVisibility)

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const grid = document.querySelector<HTMLElement>('.page-grid')
    let frame = 0
    let x = 0
    let y = 0
    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        grid?.style.setProperty('--mx', `${x}px`)
        grid?.style.setProperty('--my', `${y}px`)
        grid?.setAttribute('data-spot', '')
      })
    }
    const onLeave = () => grid?.removeAttribute('data-spot')
    if (fine && grid && !reducedMotion()) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
    }
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return null
}

/** Animates the first number in the element's text node from 0, keeping its prefix, suffix and decimals. */
function countUp(el: HTMLElement) {
  const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && /\d/.test(n.nodeValue ?? ''))
  if (!node) return
  const text = node.nodeValue ?? ''
  const match = text.match(/\d[\d,]*(\.\d+)?/)
  if (!match || match.index === undefined) return
  const target = Number(match[0].replace(/,/g, ''))
  const decimals = match[1] ? match[1].length - 1 : 0
  const before = text.slice(0, match.index)
  const after = text.slice(match.index + match[0].length)
  const useGrouping = match[0].includes(',')
  const format = (n: number) => n.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping })
  const duration = 1200
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - (1 - t) ** 3
    node.nodeValue = before + format(target * eased) + after
    if (t < 1) requestAnimationFrame(tick)
    else node.nodeValue = text // land exactly on the server-rendered value
  }
  requestAnimationFrame(tick)
}
