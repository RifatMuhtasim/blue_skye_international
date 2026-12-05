import type { CSSProperties } from 'react'

type Beam = { axis: 'x' | 'y'; at: number; delay: number; duration: number }
type GridNode = { x: number; y: number; delay: number }
type Preset = { dense?: boolean; at: string; spread: string; beams: Beam[]; nodes: GridNode[] }

/*
 * One preset per kind of brand-navy surface. `at`/`spread` place the radial fade (CSS
 * radial-gradient position and size); beams and nodes are in grid cells (64px) from the
 * surface's top-left corner, so every beam runs exactly along a grid line.
 */
const PRESETS = {
  // Inner-page heroes: a fine two-level grid that fades in from the top right.
  hero: {
    dense: true,
    at: '78% 0%',
    spread: '70% 115%',
    beams: [
      { axis: 'x', at: 2, delay: 0.6, duration: 9 },
      { axis: 'x', at: 7, delay: 5.2, duration: 12 },
      { axis: 'y', at: 17, delay: 2.4, duration: 10 },
    ],
    nodes: [
      { x: 17, y: 2, delay: 0 },
      { x: 13, y: 5, delay: 1.7 },
      { x: 20, y: 7, delay: 3.4 },
    ],
  },
  // Home hero: over the dark side of the photograph, behind the headline.
  photo: {
    dense: true,
    at: '18% 45%',
    spread: '55% 90%',
    beams: [
      { axis: 'x', at: 3, delay: 1, duration: 10 },
      { axis: 'x', at: 9, delay: 6, duration: 13 },
      { axis: 'y', at: 5, delay: 3.5, duration: 11 },
    ],
    nodes: [
      { x: 5, y: 3, delay: 0.4 },
      { x: 9, y: 9, delay: 2.6 },
    ],
  },
  // Full-width feature bands ("How it works"): rising from the glow in the bottom left.
  band: {
    at: '0% 100%',
    spread: '75% 110%',
    beams: [
      { axis: 'x', at: 3, delay: 1, duration: 10 },
      { axis: 'y', at: 5, delay: 4, duration: 11 },
    ],
    nodes: [{ x: 5, y: 3, delay: 0.8 }],
  },
  // Rounded call-to-action and quote panels: spreading from the glow in the top left.
  panel: {
    at: '0% 0%',
    spread: '65% 95%',
    beams: [
      { axis: 'x', at: 2, delay: 2, duration: 10 },
      { axis: 'y', at: 6, delay: 6, duration: 12 },
    ],
    nodes: [{ x: 6, y: 2, delay: 1.2 }],
  },
  // Product panels (card machine offer): a blueprint behind the devices.
  product: {
    dense: true,
    at: '82% 55%',
    spread: '45% 85%',
    beams: [
      { axis: 'x', at: 4, delay: 1.5, duration: 9 },
      { axis: 'y', at: 15, delay: 4.5, duration: 10 },
    ],
    nodes: [{ x: 15, y: 4, delay: 0.6 }],
  },
  // Footer sign-off.
  footer: {
    at: '100% 0%',
    spread: '55% 75%',
    beams: [
      { axis: 'x', at: 1, delay: 3, duration: 12 },
      { axis: 'y', at: 19, delay: 7, duration: 13 },
    ],
    nodes: [{ x: 19, y: 1, delay: 1.5 }],
  },
  // Centred layouts (404).
  center: {
    dense: true,
    at: '50% 30%',
    spread: '60% 85%',
    beams: [
      { axis: 'x', at: 3, delay: 0.8, duration: 10 },
      { axis: 'y', at: 10, delay: 3.6, duration: 11 },
    ],
    nodes: [{ x: 10, y: 3, delay: 0 }],
  },
} satisfies Record<string, Preset>

/**
 * Decorative blueprint grid for brand-navy surfaces: sky-blue lines that fade out from a focal
 * point, light pulses that travel along the lines and a few softly glowing intersections.
 * Place it inside a `relative isolate` container, after any glow layer. Hidden from assistive
 * technology; the motion stops for visitors who prefer reduced motion (see app.css).
 */
export function GridBackdrop({ variant, className = '' }: { variant: keyof typeof PRESETS; className?: string }) {
  const preset: Preset = PRESETS[variant]
  return (
    <div
      aria-hidden="true"
      className={`grid-backdrop -z-10 ${preset.dense ? 'grid-backdrop-dense' : ''} ${className}`}
      style={{ '--grid-at': preset.at, '--grid-spread': preset.spread } as CSSProperties}
    >
      {preset.beams.map((b) => (
        <span
          key={`${b.axis}${b.at}`}
          className={b.axis === 'x' ? 'grid-beam grid-beam-x' : 'grid-beam grid-beam-y'}
          style={{ '--beam-at': b.at, '--beam-delay': `${b.delay}s`, '--beam-dur': `${b.duration}s` } as CSSProperties}
        />
      ))}
      {preset.nodes.map((n) => (
        <span
          key={`${n.x}-${n.y}`}
          className="grid-node"
          style={{ '--node-x': n.x, '--node-y': n.y, '--node-delay': `${n.delay}s` } as CSSProperties}
        />
      ))}
    </div>
  )
}
