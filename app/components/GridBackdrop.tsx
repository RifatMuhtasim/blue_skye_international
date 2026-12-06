import type { CSSProperties } from 'react'

type Beam = { axis: 'x' | 'y'; at: number; delay: number; duration: number; rev: boolean }
type GridNode = { x: number; y: number; delay: number; period: number; beam: number | null }
type Layout = {
  /** Rough extent of the viewport in grid cells at desktop width, used to place beams and nodes. */
  cols: number
  rows: number
  beams: number
  nodes: number
}

/** Small, fast, seeded PRNG (mulberry32): the same seed always yields the same sequence. */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

const round = (n: number) => Math.round(n * 100) / 100
const MOBILE_COLS = 3 // a 360px phone shows about four 96px page-grid columns

function generate(layout: Layout, seed: string) {
  const rand = mulberry32(hash(seed))
  const int = (min: number, max: number) => min + Math.floor(rand() * (max - min + 1))

  const beams: Beam[] = []
  const usedX = new Set<number>()
  const usedY = new Set<number>()
  for (let i = 0; i < layout.beams; i++) {
    const axis = i % 2 === 0 ? 'x' : 'y'
    const used = axis === 'x' ? usedX : usedY
    const max = axis === 'x' ? layout.rows - 1 : i < 3 ? MOBILE_COLS : layout.cols - 1
    let at = int(1, max)
    for (let tries = 0; used.has(at) && tries < 8; tries++) at = int(1, max)
    used.add(at)
    beams.push({ axis, at, delay: round(rand() * 3), duration: round(4 + rand() * 3), rev: rand() < 0.34 })
  }

  // Most nodes sit on a beam's line and flash as its bright head passes; the rest pulse on their own.
  const nodes: GridNode[] = []
  for (let i = 0; i < layout.nodes; i++) {
    const onBeam = i < Math.ceil(layout.nodes * 0.7)
    if (onBeam) {
      const b = i % beams.length
      const beam = beams[b]
      const along = beam.axis === 'x' ? int(1, b < 3 ? MOBILE_COLS : layout.cols - 1) : int(1, layout.rows - 1)
      const length = beam.axis === 'x' ? layout.cols : layout.rows
      // The strip slides from -100% to +100% with its head 4% from its leading end, so the head
      // crosses a point f (0–1) of the surface at progress (f + 0.04) / 2. Reverse beams run the
      // mirror image, so measure f from the far edge.
      const f = along / length
      const at = ((beam.rev ? 1 - f : f) + 0.04) / 2
      nodes.push({
        x: beam.axis === 'x' ? along : beam.at,
        y: beam.axis === 'x' ? beam.at : along,
        delay: round(beam.delay + at * beam.duration),
        period: beam.duration,
        beam: b,
      })
    } else {
      nodes.push({ x: int(1, layout.cols - 1), y: int(1, layout.rows - 1), delay: round(rand() * 5), period: 5, beam: null })
    }
  }
  return { beams, nodes }
}

/** Light pulses travelling along the grid lines, and the intersections that flash as they pass. */
function Pulses({ pattern }: { pattern: ReturnType<typeof generate> }) {
  return (
    <>
      {pattern.beams.map((b, i) => (
        <span
          key={`b${i}`}
          data-i={i}
          className={`grid-beam grid-beam-${b.axis}${b.rev ? ' grid-beam-rev' : ''}`}
          style={{ '--beam-at': b.at, '--beam-delay': `${b.delay}s`, '--beam-dur': `${b.duration}s` } as CSSProperties}
        />
      ))}
      {pattern.nodes.map((n, i) => (
        <span
          key={`n${i}`}
          data-i={n.beam ?? undefined}
          className={n.beam === null ? 'grid-node' : 'grid-node grid-node-sync'}
          style={{ '--node-x': n.x, '--node-y': n.y, '--node-delay': `${n.delay}s`, '--node-period': `${n.period}s` } as CSSProperties}
        />
      ))}
    </>
  )
}

/*
 * Pulse layouts, in grid cells across a wide desktop viewport. Generated from a seeded pseudo-random
 * sequence once at module load, so server and client markup are identical (no hydration mismatch).
 * The first three beams stay within the first three columns so phones, which show only those three,
 * still see movement.
 */
const PAGE_PULSES = generate({ cols: 20, rows: 11, beams: 6, nodes: 8 }, 'page')
const HERO_PULSES = generate({ cols: 20, rows: 12, beams: 6, nodes: 8 }, 'hero')

/**
 * The home page banner's own fine blueprint grid (with a quarter-cell minor grid), over the dark side
 * of the photograph. The photo hides the page grid, so this is still the only grid on screen there.
 * Place it inside a `relative isolate` container, after the photo overlays.
 */
export function GridBackdrop() {
  return (
    <div aria-hidden="true" className="grid-backdrop -z-10">
      <Pulses pattern={HERO_PULSES} />
    </div>
  )
}

/**
 * The single grid behind every page: fixed, full-viewport, with travelling pulses, a slow diagonal
 * drift (one cell, seamless loop), slight scroll parallax and, on desktop, a pointer spotlight
 * (vars set by MotionController).
 */
export function PageGrid() {
  return (
    <div aria-hidden="true" className="page-grid">
      <div className="page-grid__pan">
        <div className="page-grid__spot" />
        <Pulses pattern={PAGE_PULSES} />
      </div>
    </div>
  )
}
