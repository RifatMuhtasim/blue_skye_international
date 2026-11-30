import { useId } from 'react'

/**
 * Product-style vector renders of payment hardware, in the brand palette and free of
 * third-party logos. Placeholders until real product photography is supplied (see README).
 */
export type DeviceArtVariant = 'portable' | 'countertop' | 'smartpos' | 'epos-station' | 'dual-screen' | 'online'

const LABELS: Record<DeviceArtVariant, string> = {
  portable: 'Portable card terminal with touchscreen showing a contactless payment and a printed receipt',
  countertop: 'Countertop card terminal with keypad and touchscreen',
  smartpos: 'Large-screen Android payment terminal with built-in receipt printer',
  'epos-station': 'Touchscreen EPOS till on a stand with a portable card terminal',
  'dual-screen': 'Dual-screen EPOS till with cash drawer and card terminal',
  online: 'Laptop checkout page and phone pay-by-link screen taking an online card payment',
}

const C = {
  navy: '#0a1b30',
  blue: '#1f5ea8',
  sky: '#00adf1',
  ink: '#1f2933',
  muted: '#8a96a3',
  line: '#e4e9ef',
  ivory: '#f7f5f0',
  warm: '#f2b45a',
  green: '#22a06b',
  red: '#e5484d',
  amber: '#f5b301',
}

const FONT = "'Plus Jakarta Sans', system-ui, sans-serif"

type Ids = ReturnType<typeof makeIds>
const makeIds = (uid: string) => ({
  body: `${uid}-body`,
  bodyHi: `${uid}-bodyhi`,
  screen: `${uid}-screen`,
  glass: `${uid}-glass`,
  sheen: `${uid}-sheen`,
  paper: `${uid}-paper`,
  metal: `${uid}-metal`,
  key: `${uid}-key`,
  shadow: `${uid}-shadow`,
  soft: `${uid}-soft`,
})

function Defs({ id }: { id: Ids }) {
  return (
    <defs>
      <linearGradient id={id.body} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#22385a" />
        <stop offset="0.55" stopColor="#12233a" />
        <stop offset="1" stopColor="#081321" />
      </linearGradient>
      <linearGradient id={id.bodyHi} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
        <stop offset="0.12" stopColor="#ffffff" stopOpacity="0.04" />
        <stop offset="0.88" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id={id.screen} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#eef3f8" />
      </linearGradient>
      <linearGradient id={id.glass} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0d1a2b" />
        <stop offset="1" stopColor="#050c16" />
      </linearGradient>
      <linearGradient id={id.sheen} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
        <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.08" />
        <stop offset="0.36" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={id.paper} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#ece8df" />
      </linearGradient>
      <linearGradient id={id.metal} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#9aa6b4" />
        <stop offset="0.5" stopColor="#dfe5ec" />
        <stop offset="1" stopColor="#8794a3" />
      </linearGradient>
      <linearGradient id={id.key} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#334b6b" />
        <stop offset="1" stopColor="#1a2c44" />
      </linearGradient>
      <filter id={id.shadow} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter id={id.soft} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0a1b30" floodOpacity="0.22" />
      </filter>
    </defs>
  )
}

const FloorShadow = ({ id, cx, w, y = 216 }: { id: Ids; cx: number; w: number; y?: number }) => (
  <ellipse cx={cx} cy={y} rx={w / 2} ry={7} fill={C.navy} opacity={0.28} filter={`url(#${id.shadow})`} />
)

const Contactless = ({ x, y, s = 1, color = C.sky }: { x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round">
    <path d="M0 -4a5 5 0 0 1 0 8M4 -7a9 9 0 0 1 0 14M8 -10a13 13 0 0 1 0 20" />
  </g>
)

/** Glass + sheen overlay for any screen rectangle. */
const Sheen = ({ id, x, y, w, h, r }: { id: Ids; x: number; y: number; w: number; h: number; r: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id.sheen})`} pointerEvents="none" />
)

/** Card payment screen: amount, prompt and contactless mark. */
function PayScreen({ id, x, y, w, h, amount = '£24.50' }: { id: Ids; x: number; y: number; w: number; h: number; amount?: string }) {
  const cx = x + w / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.07} fill={`url(#${id.screen})`} />
      {/* status bar */}
      <rect x={x + w * 0.08} y={y + h * 0.04} width={w * 0.22} height={h * 0.018} rx={1} fill={C.muted} opacity={0.5} />
      <rect x={x + w * 0.74} y={y + h * 0.04} width={w * 0.18} height={h * 0.018} rx={1} fill={C.muted} opacity={0.5} />
      <text x={cx} y={y + h * 0.17} textAnchor="middle" fontFamily={FONT} fontSize={w * 0.09} fill={C.muted} fontWeight={600}>
        Total to pay
      </text>
      <text x={cx} y={y + h * 0.31} textAnchor="middle" fontFamily={FONT} fontSize={w * 0.2} fill={C.navy} fontWeight={800}>
        {amount}
      </text>
      <circle cx={cx} cy={y + h * 0.55} r={w * 0.19} fill={C.sky} opacity={0.12} />
      <circle cx={cx} cy={y + h * 0.55} r={w * 0.13} fill={C.sky} opacity={0.18} />
      <Contactless x={cx - w * 0.06} y={y + h * 0.55} s={w / 70} color={C.blue} />
      <text x={cx} y={y + h * 0.77} textAnchor="middle" fontFamily={FONT} fontSize={w * 0.075} fill={C.ink} fontWeight={600}>
        Tap, insert or swipe
      </text>
      <rect x={x + w * 0.12} y={y + h * 0.84} width={w * 0.76} height={h * 0.09} rx={h * 0.045} fill={C.navy} />
      <text x={cx} y={y + h * 0.9} textAnchor="middle" fontFamily={FONT} fontSize={w * 0.07} fill="#fff" fontWeight={700}>
        Cancel
      </text>
      <Sheen id={id} x={x} y={y} w={w} h={h} r={w * 0.07} />
    </g>
  )
}

/** EPOS till screen: categories, product grid and an order ticket. */
function PosScreen({ id, x, y, w, h }: { id: Ids; x: number; y: number; w: number; h: number }) {
  const side = w * 0.16
  const order = w * 0.3
  const gx = x + side + w * 0.02
  const gw = w - side - order - w * 0.04
  const cols = 3
  const rows = 3
  const tw = (gw - (cols - 1) * w * 0.015) / cols
  const th = (h * 0.78 - (rows - 1) * h * 0.03) / rows
  const tiles = [C.blue, C.sky, C.warm, '#7aa7d8', C.navy, '#9ad7f0', '#e98f6e', C.blue, '#66c2a5']
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={`url(#${id.screen})`} />
      {/* top bar */}
      <rect x={x} y={y} width={w} height={h * 0.1} rx={4} fill={C.navy} />
      <rect x={x + w * 0.03} y={y + h * 0.035} width={w * 0.12} height={h * 0.03} rx={1.5} fill="#fff" opacity={0.85} />
      <circle cx={x + w * 0.95} cy={y + h * 0.05} r={h * 0.022} fill={C.sky} />
      {/* categories */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={x + w * 0.02}
          y={y + h * 0.15 + i * h * 0.15}
          width={side - w * 0.02}
          height={h * 0.11}
          rx={3}
          fill={i === 0 ? C.blue : '#fff'}
          stroke={i === 0 ? 'none' : C.line}
        />
      ))}
      {/* product grid */}
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols)
        const c = i % cols
        const tx = gx + c * (tw + w * 0.015)
        const ty = y + h * 0.15 + r * (th + h * 0.03)
        return (
          <g key={i}>
            <rect x={tx} y={ty} width={tw} height={th} rx={4} fill={tiles[i]} />
            <rect x={tx + tw * 0.12} y={ty + th * 0.68} width={tw * 0.6} height={th * 0.1} rx={1.5} fill="#fff" opacity={0.85} />
          </g>
        )
      })}
      {/* order ticket */}
      <rect x={x + w - order} y={y + h * 0.13} width={order - w * 0.02} height={h * 0.84} rx={4} fill="#fff" stroke={C.line} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={x + w - order + w * 0.02} y={y + h * 0.2 + i * h * 0.1} width={order * 0.45} height={h * 0.03} rx={1.5} fill={C.ink} opacity={0.55} />
          <rect x={x + w - w * 0.08} y={y + h * 0.2 + i * h * 0.1} width={w * 0.045} height={h * 0.03} rx={1.5} fill={C.ink} opacity={0.55} />
        </g>
      ))}
      <rect x={x + w - order + w * 0.02} y={y + h * 0.82} width={order - w * 0.06} height={h * 0.11} rx={h * 0.055} fill={C.green} />
      <text
        x={x + w - order / 2 - w * 0.01}
        y={y + h * 0.895}
        textAnchor="middle"
        fontFamily={FONT}
        fontSize={h * 0.065}
        fill="#fff"
        fontWeight={700}
      >
        Pay £32.40
      </text>
      <Sheen id={id} x={x} y={y} w={w} h={h} r={4} />
    </g>
  )
}

/** Receipt emerging from a printer slot. */
const Receipt = ({ id, x, y, w, h }: { id: Ids; x: number; y: number; w: number; h: number }) => (
  <g>
    <path
      d={`M${x} ${y + h} V${y + 4} l${w / 8} -4 l${w / 8} 4 l${w / 8} -4 l${w / 8} 4 l${w / 8} -4 l${w / 8} 4 l${w / 8} -4 l${w / 8} 4 V${y + h} Z`}
      fill={`url(#${id.paper})`}
      stroke="#d9d3c6"
      strokeWidth={0.6}
    />
    {[0.3, 0.48, 0.66].map((t, i) => (
      <rect key={t} x={x + w * 0.18} y={y + h * t} width={w * (i === 2 ? 0.35 : 0.64)} height={1.6} rx={0.8} fill="#9aa3ad" />
    ))}
  </g>
)

// ---------------------------------------------------------------------------
// Devices

function Portable({ id, x = 122, y = 46, scale = 1 }: { id: Ids; x?: number; y?: number; scale?: number }) {
  const w = 76
  const h = 168
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Receipt id={id} x={14} y={-30} w={48} h={26} />
      {/* printer head */}
      <rect x={6} y={-12} width={w - 12} height={26} rx={11} fill={`url(#${id.body})`} />
      <rect x={14} y={-6} width={w - 28} height={3} rx={1.5} fill="#050c16" />
      {/* body */}
      <rect x={0} y={0} width={w} height={h} rx={14} fill={`url(#${id.body})`} />
      <rect x={0} y={0} width={w} height={h} rx={14} fill={`url(#${id.bodyHi})`} />
      <rect x={w} y={46} width={2.5} height={22} rx={1.2} fill="#0b1626" />
      <rect x={-2.5} y={52} width={2.5} height={14} rx={1.2} fill="#0b1626" />
      {/* glass + screen */}
      <rect x={5} y={8} width={w - 10} height={128} rx={8} fill={`url(#${id.glass})`} />
      <PayScreen id={id} x={8} y={11} w={w - 16} h={122} />
      {/* chin */}
      <circle cx={w / 2} cy={150} r={4.5} fill="#0b1626" stroke="#2b4466" strokeWidth={1} />
      <circle cx={w - 14} cy={18} r={0} />
    </g>
  )
}

function SmartPos({ id, x = 108, y = 50, scale = 1 }: { id: Ids; x?: number; y?: number; scale?: number }) {
  const w = 104
  const h = 164
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Receipt id={id} x={22} y={-30} w={60} h={24} />
      {/* printer module */}
      <path d={`M10 10 V-4 Q10 -12 20 -12 H${w - 20} Q${w - 10} -12 ${w - 10} -4 V10 Z`} fill={`url(#${id.body})`} />
      <rect x={20} y={-7} width={w - 40} height={3} rx={1.5} fill="#050c16" />
      {/* body */}
      <rect x={0} y={4} width={w} height={h} rx={16} fill={`url(#${id.body})`} />
      <rect x={0} y={4} width={w} height={h} rx={16} fill={`url(#${id.bodyHi})`} />
      <rect x={w} y={50} width={2.5} height={24} rx={1.2} fill="#0b1626" />
      <rect x={6} y={14} width={w - 12} height={128} rx={9} fill={`url(#${id.glass})`} />
      <PayScreen id={id} x={9} y={17} w={w - 18} h={122} amount="£18.90" />
      {/* nav keys */}
      {[-18, 0, 18].map((d) => (
        <rect key={d} x={w / 2 + d - 4} y={152} width={8} height={2.5} rx={1.2} fill="#5d7593" />
      ))}
    </g>
  )
}

function Countertop({ id, x = 94, y = 20, scale = 1 }: { id: Ids; x?: number; y?: number; scale?: number }) {
  // One-piece countertop terminal: printer on top, framed screen, 4-column keypad, card slot at the front.
  const W = 132
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']
  const fn = [
    { color: C.red, label: '✕' },
    { color: C.amber, label: '‹' },
    { color: C.green, label: '✓' },
  ]
  const kw = 21
  const kh = 14
  const gx = 5
  const gy = 4
  const kx0 = (W - (4 * kw + 3 * gx)) / 2
  const ky0 = 104
  const body = `M24 16 H${W - 24} Q${W - 10} 16 ${W - 9} 30 L${W} 178 Q${W + 1} 192 ${W - 14} 192 H14 Q-1 192 0 178 L9 30 Q10 16 24 16 Z`
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* receipt + printer */}
      <Receipt id={id} x={34} y={-16} w={64} h={26} />
      <rect x={18} y={0} width={W - 36} height={28} rx={12} fill={`url(#${id.body})`} />
      <rect x={18} y={0} width={W - 36} height={28} rx={12} fill={`url(#${id.bodyHi})`} />
      <rect x={30} y={7} width={W - 60} height={3} rx={1.5} fill="#050c16" />

      {/* body */}
      <path d={body} fill={`url(#${id.body})`} />
      <path d={body} fill={`url(#${id.bodyHi})`} />
      <path d={`M24 17 H${W - 24}`} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={1} />

      {/* screen */}
      <rect x={18} y={25} width={W - 36} height={70} rx={10} fill={`url(#${id.glass})`} />
      <rect x={22} y={29} width={W - 44} height={62} rx={7} fill={`url(#${id.screen})`} />
      <rect x={28} y={33} width={16} height={2} rx={1} fill={C.muted} opacity={0.5} />
      <rect x={W - 44} y={33} width={16} height={2} rx={1} fill={C.muted} opacity={0.5} />
      <text x={W / 2} y={45} textAnchor="middle" fontFamily={FONT} fontSize={6.5} fill={C.muted} fontWeight={600}>
        Total to pay
      </text>
      <text x={W / 2} y={61} textAnchor="middle" fontFamily={FONT} fontSize={15} fill={C.navy} fontWeight={800}>
        £12.80
      </text>
      <circle cx={W / 2} cy={72} r={6.5} fill={C.sky} opacity={0.15} />
      <Contactless x={W / 2 - 4} y={72} s={0.55} color={C.blue} />
      <text x={W / 2} y={86} textAnchor="middle" fontFamily={FONT} fontSize={5.2} fill={C.ink} fontWeight={600}>
        Tap, insert or swipe
      </text>
      <Sheen id={id} x={22} y={29} w={W - 44} h={62} r={7} />

      {/* speaker grille */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={W / 2 - 8 + i * 4} cy={98.5} r={0.9} fill="#3a5576" />
      ))}

      {/* keypad: 3 numeric columns + function column */}
      {keys.map((k, i) => {
        const r = Math.floor(i / 3)
        const c = i % 3
        const kx = kx0 + c * (kw + gx)
        const ky = ky0 + r * (kh + gy)
        return (
          <g key={k}>
            <rect x={kx} y={ky + 1.2} width={kw} height={kh} rx={3.5} fill="#050c16" opacity={0.6} />
            <rect x={kx} y={ky} width={kw} height={kh} rx={3.5} fill={`url(#${id.key})`} />
            <rect x={kx + 2} y={ky + 1} width={kw - 4} height={1} rx={0.5} fill="#ffffff" opacity={0.18} />
            <text x={kx + kw / 2} y={ky + 10} textAnchor="middle" fontFamily={FONT} fontSize={7.5} fill="#eef3f8" fontWeight={700}>
              {k}
            </text>
          </g>
        )
      })}
      {fn.map((f, r) => {
        const kx = kx0 + 3 * (kw + gx)
        const ky = ky0 + r * (kh + gy)
        return (
          <g key={f.label}>
            <rect x={kx} y={ky + 1.2} width={kw} height={kh} rx={3.5} fill="#050c16" opacity={0.6} />
            <rect x={kx} y={ky} width={kw} height={kh} rx={3.5} fill={f.color} />
            <rect x={kx + 2} y={ky + 1} width={kw - 4} height={1} rx={0.5} fill="#ffffff" opacity={0.35} />
            <text x={kx + kw / 2} y={ky + 10.2} textAnchor="middle" fontFamily={FONT} fontSize={8} fill="#ffffff" fontWeight={800}>
              {f.label}
            </text>
          </g>
        )
      })}
      {/* menu key */}
      {(() => {
        const kx = kx0 + 3 * (kw + gx)
        const ky = ky0 + 3 * (kh + gy)
        return (
          <g>
            <rect x={kx} y={ky + 1.2} width={kw} height={kh} rx={3.5} fill="#050c16" opacity={0.6} />
            <rect x={kx} y={ky} width={kw} height={kh} rx={3.5} fill={`url(#${id.key})`} />
            {[0, 1, 2].map((l) => (
              <rect key={l} x={kx + 7} y={ky + 4.5 + l * 2.5} width={7} height={1} rx={0.5} fill="#eef3f8" />
            ))}
          </g>
        )
      })()}

      {/* front lip with chip card slot */}
      <rect x={4} y={182} width={W - 8} height={12} rx={6} fill="#071222" />
      <rect x={34} y={186.5} width={W - 68} height={3} rx={1.5} fill="#000000" />
      <rect x={34} y={190} width={W - 68} height={0.8} rx={0.4} fill="#ffffff" opacity={0.15} />
    </g>
  )
}

function Monitor({ id, x, y, w, h, stand = true }: { id: Ids; x: number; y: number; w: number; h: number; stand?: boolean }) {
  return (
    <g>
      {stand && (
        <g>
          <rect x={x + w / 2 - 7} y={y + h - 4} width={14} height={40} fill={`url(#${id.metal})`} />
          <rect x={x + w / 2 - 44} y={y + h + 34} width={88} height={9} rx={4.5} fill={`url(#${id.metal})`} />
        </g>
      )}
      <rect x={x} y={y} width={w} height={h} rx={9} fill={`url(#${id.body})`} />
      <rect x={x} y={y} width={w} height={h} rx={9} fill={`url(#${id.bodyHi})`} />
      <PosScreen id={id} x={x + 6} y={y + 6} w={w - 12} h={h - 12} />
    </g>
  )
}

function CashDrawer({ id, x, y, w }: { id: Ids; x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={30} rx={5} fill={`url(#${id.body})`} />
      <rect x={x} y={y} width={w} height={30} rx={5} fill={`url(#${id.bodyHi})`} />
      <rect x={x + 6} y={y + 7} width={w - 12} height={2} rx={1} fill="#050c16" opacity={0.7} />
      <circle cx={x + w / 2} cy={y + 19} r={3} fill={`url(#${id.metal})`} />
    </g>
  )
}

function Laptop({ id }: { id: Ids }) {
  const x = 40
  const y = 40
  const w = 186
  const h = 120
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill={`url(#${id.body})`} />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx={4} fill={`url(#${id.screen})`} />
      {/* browser bar */}
      <rect x={x + 6} y={y + 6} width={w - 12} height={12} rx={4} fill="#e8edf3" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 14 + i * 7} cy={y + 12} r={2} fill={[C.red, C.amber, C.green][i]} />
      ))}
      <rect x={x + 40} y={y + 9} width={w - 80} height={6} rx={3} fill="#fff" />
      {/* checkout */}
      <text x={x + 20} y={y + 34} fontFamily={FONT} fontSize={8} fill={C.navy} fontWeight={800}>
        Secure checkout
      </text>
      <rect x={x + 20} y={y + 42} width={88} height={13} rx={3} fill="#fff" stroke={C.line} />
      <rect x={x + 20} y={y + 60} width={42} height={13} rx={3} fill="#fff" stroke={C.line} />
      <rect x={x + 66} y={y + 60} width={42} height={13} rx={3} fill="#fff" stroke={C.line} />
      <rect x={x + 24} y={y + 47} width={34} height={3} rx={1.5} fill={C.muted} opacity={0.6} />
      <rect x={x + 20} y={y + 80} width={88} height={16} rx={8} fill={C.blue} />
      <text x={x + 64} y={y + 91} textAnchor="middle" fontFamily={FONT} fontSize={7} fill="#fff" fontWeight={700}>
        Pay £46.00
      </text>
      {/* order summary */}
      <rect x={x + 118} y={y + 26} width={w - 136} height={74} rx={4} fill={C.ivory} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + 124} y={y + 34 + i * 12} width={30} height={3} rx={1.5} fill={C.ink} opacity={0.5} />
      ))}
      <rect x={x + 124} y={y + 84} width={36} height={4} rx={2} fill={C.navy} />
      <Sheen id={id} x={x + 6} y={y + 6} w={w - 12} h={h - 12} r={4} />
      {/* base */}
      <path d={`M${x - 16} ${y + h + 2} H${x + w + 16} L${x + w + 4} ${y + h + 14} H${x - 4} Z`} fill={`url(#${id.metal})`} />
      <rect x={x + w / 2 - 16} y={y + h + 2} width={32} height={3} rx={1.5} fill="#7b8796" />
    </g>
  )
}

function Phone({ id, x, y }: { id: Ids; x: number; y: number }) {
  const w = 60
  const h = 120
  return (
    <g filter={`url(#${id.soft})`}>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={`url(#${id.body})`} />
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={9} fill={`url(#${id.screen})`} />
      <rect x={x + w / 2 - 9} y={y + 7} width={18} height={4} rx={2} fill="#0b1626" />
      <text x={x + w / 2} y={y + 28} textAnchor="middle" fontFamily={FONT} fontSize={5.5} fill={C.muted} fontWeight={600}>
        Payment request
      </text>
      <text x={x + w / 2} y={y + 44} textAnchor="middle" fontFamily={FONT} fontSize={12} fill={C.navy} fontWeight={800}>
        £18.00
      </text>
      <rect x={x + 9} y={y + 54} width={w - 18} height={22} rx={4} fill={C.sky} opacity={0.15} />
      <rect x={x + 13} y={y + 59} width={20} height={3} rx={1.5} fill={C.blue} />
      <rect x={x + 13} y={y + 66} width={30} height={3} rx={1.5} fill={C.muted} opacity={0.6} />
      <rect x={x + 9} y={y + 92} width={w - 18} height={13} rx={6.5} fill={C.navy} />
      <text x={x + w / 2} y={y + 100.5} textAnchor="middle" fontFamily={FONT} fontSize={5.5} fill="#fff" fontWeight={700}>
        Pay now
      </text>
      <Sheen id={id} x={x + 4} y={y + 4} w={w - 8} h={h - 8} r={9} />
    </g>
  )
}

export function DeviceArt({ variant, className = '' }: { variant: DeviceArtVariant; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = makeIds(`da${uid}`)
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label={LABELS[variant]} className={className}>
      <Defs id={id} />
      {variant === 'portable' && (
        <>
          <FloorShadow id={id} cx={160} w={110} />
          <Portable id={id} />
        </>
      )}
      {variant === 'smartpos' && (
        <>
          <FloorShadow id={id} cx={160} w={140} y={218} />
          <SmartPos id={id} />
        </>
      )}
      {variant === 'countertop' && (
        <>
          <FloorShadow id={id} cx={160} w={150} y={218} />
          <Countertop id={id} />
        </>
      )}
      {variant === 'epos-station' && (
        <>
          <FloorShadow id={id} cx={150} w={230} y={218} />
          <Monitor id={id} x={40} y={28} w={186} h={124} />
          <Portable id={id} x={238} y={124} scale={0.5} />
        </>
      )}
      {variant === 'dual-screen' && (
        <>
          <FloorShadow id={id} cx={150} w={250} y={220} />
          {/* customer display, behind */}
          <g transform="translate(176 46)">
            <rect x={0} y={0} width={84} height={64} rx={7} fill={`url(#${id.body})`} />
            <rect x={5} y={5} width={74} height={54} rx={3} fill={`url(#${id.screen})`} />
            <text x={42} y={26} textAnchor="middle" fontFamily={FONT} fontSize={6} fill={C.muted} fontWeight={600}>
              Your total
            </text>
            <text x={42} y={44} textAnchor="middle" fontFamily={FONT} fontSize={13} fill={C.navy} fontWeight={800}>
              £32.40
            </text>
            <Sheen id={id} x={5} y={5} w={74} h={54} r={3} />
            <rect x={38} y={64} width={8} height={70} fill={`url(#${id.metal})`} />
          </g>
          <CashDrawer id={id} x={40} y={184} w={170} />
          <Monitor id={id} x={30} y={40} w={168} h={112} stand={false} />
          <rect x={107} y={150} width={14} height={34} fill={`url(#${id.metal})`} />
          <Portable id={id} x={244} y={128} scale={0.48} />
        </>
      )}
      {variant === 'online' && (
        <>
          <FloorShadow id={id} cx={150} w={240} y={180} />
          <Laptop id={id} />
          <Phone id={id} x={222} y={76} />
        </>
      )}
    </svg>
  )
}
