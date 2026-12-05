import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { primaryServices, secondaryServices, type Service } from '../../content/services'
import { useClientValue } from '../../lib/useClientValue'
import { Icon } from '../Icon'

const ordered: Service[] = [...primaryServices, ...secondaryServices]

const PANEL_MAX = 352 // px — about 6 options
const PANEL_MIN = 200 // below this, prefer opening upwards
const GAP = 12

/**
 * Decide whether the panel opens down or up, and how tall it can be, so it is never
 * cut off by the viewport or by an ancestor that clips its contents (overflow: hidden).
 */
function measurePlacement(trigger: HTMLElement | null): { up: boolean; maxHeight: number } {
  const box = trigger?.offsetParent as HTMLElement | null
  if (!box) return { up: false, maxHeight: PANEL_MAX }
  const r = box.getBoundingClientRect()
  let top = 0
  let bottom = window.innerHeight
  for (let el = box.parentElement; el; el = el.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(el)
    if ([overflowX, overflowY].some((o) => o !== 'visible')) {
      const c = el.getBoundingClientRect()
      top = Math.max(top, c.top)
      bottom = Math.min(bottom, c.bottom)
    }
  }
  const below = bottom - r.bottom - GAP
  const above = r.top - top - GAP
  const up = below < Math.min(PANEL_MAX, PANEL_MIN) && above > below
  return { up, maxHeight: Math.max(160, Math.min(PANEL_MAX, up ? above : below)) }
}

/**
 * Branded service picker (WAI-ARIA "select-only combobox").
 *
 * - Prerendered HTML and no-JS visitors get a native <select> (works everywhere).
 * - After hydration it becomes a custom listbox: icons, short descriptions, grouping,
 *   full keyboard support (arrows, Home/End, Enter/Space, Escape, Tab, type-ahead).
 * - Submits as a normal form field via a hidden input with the same `name`.
 * - Place it inside a `relative` field box: the whole box becomes the click target and the
 *   option panel lines up with the box's edges.
 */
export function ServiceSelect({
  id,
  labelId,
  name = 'service',
  defaultValue,
  className = '',
}: {
  id: string
  /** id of the visible label element */
  labelId: string
  name?: string
  defaultValue?: string
  /** classes for the visible value text / native select */
  className?: string
}) {
  const hydrated = useClientValue(() => 1, 0) === 1
  const [value, setValue] = useState(defaultValue ?? ordered[0].slug)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  // Where the panel opens and how tall it may be, measured each time it opens.
  const [placement, setPlacement] = useState<{ up: boolean; maxHeight: number }>({ up: false, maxHeight: PANEL_MAX })
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const typeahead = useRef({ text: '', timer: 0 })

  const selected = ordered.find((s) => s.slug === value) ?? ordered[0]
  const optionId = (i: number) => `${listId}-opt-${i}`

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  // Keep the highlighted option visible while navigating with the keyboard.
  useEffect(() => {
    if (open) document.getElementById(`${listId}-opt-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, listId])

  if (!hydrated) {
    return (
      <span className="relative block">
        <select id={id} name={name} defaultValue={value} className={`${className} cursor-pointer appearance-none truncate pr-7`}>
          {ordered.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.shortName}
            </option>
          ))}
        </select>
        <Icon name="chevron" className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted" />
      </span>
    )
  }

  const openAt = (i: number) => {
    setActive(i)
    setPlacement(measurePlacement(buttonRef.current))
    setOpen(true)
  }
  const choose = (i: number) => {
    setValue(ordered[i].slug)
    setOpen(false)
    buttonRef.current?.focus()
  }
  const indexOfValue = Math.max(0, ordered.findIndex((s) => s.slug === value))

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = ordered.length - 1
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (!open) openAt(indexOfValue)
        else setActive((a) => Math.min(last, a + 1))
        return
      case 'ArrowUp':
        e.preventDefault()
        if (!open) openAt(indexOfValue)
        else setActive((a) => Math.max(0, a - 1))
        return
      case 'Home':
        if (open) {
          e.preventDefault()
          setActive(0)
        }
        return
      case 'End':
        if (open) {
          e.preventDefault()
          setActive(last)
        }
        return
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (open) choose(active)
        else openAt(indexOfValue)
        return
      case 'Escape':
        if (open) {
          e.preventDefault()
          setOpen(false)
        }
        return
      case 'Tab':
        if (open) {
          setValue(ordered[active].slug)
          setOpen(false)
        }
        return
      default:
        // Type-ahead: jump to the first service starting with the typed letters.
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const t = typeahead.current
          window.clearTimeout(t.timer)
          t.text += e.key.toLowerCase()
          t.timer = window.setTimeout(() => (t.text = ''), 600)
          const match = ordered.findIndex((s) => s.shortName.toLowerCase().startsWith(t.text))
          if (match > -1) {
            if (open) setActive(match)
            else setValue(ordered[match].slug)
          }
        }
    }
  }

  return (
    <div ref={rootRef}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${id}`}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : openAt(indexOfValue))}
        onKeyDown={onKeyDown}
        className={`${className} flex w-full cursor-pointer items-center justify-between gap-3 text-left after:absolute after:inset-0 after:rounded-[inherit] after:content-['']`}
      >
        <span className="truncate">{selected.shortName}</span>
        <Icon name="chevron" className={`size-4 shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <ul
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        hidden={!open}
        style={{ maxHeight: placement.maxHeight }}
        className={`absolute right-0 left-0 z-40 overflow-y-auto overscroll-contain rounded-2xl bg-card p-1.5 text-left shadow-(--shadow-lift) ring-1 ring-line ${
          placement.up ? 'bottom-full mb-2' : 'top-full mt-2'
        }`}
      >
        {ordered.map((s, i) => {
          const isSelected = s.slug === value
          const isActive = i === active
          const groupLabel = i === 0 ? 'Most popular' : i === primaryServices.length ? 'More services' : null
          return (
            <li key={s.slug} role="presentation">
              {groupLabel && (
                <span
                  aria-hidden="true"
                  className={`block px-3 pt-2.5 pb-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase ${i > 0 ? 'mt-1 border-t border-line pt-3' : ''}`}
                >
                  {groupLabel}
                </span>
              )}
              <div
                id={optionId(i)}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => setActive(i)}
                onPointerDown={(e) => e.preventDefault()} // keep focus on the button
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${isActive ? 'bg-surface' : ''}`}
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full ring-1 transition-colors ${
                    isSelected ? 'bg-sky-brand text-navy-900 ring-sky-brand' : 'bg-card text-blue-brand ring-line'
                  }`}
                >
                  <Icon name={s.icon} className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.95rem] font-semibold text-heading">{s.shortName}</span>
                  <span className="block truncate text-xs text-muted">{s.tagline}</span>
                </span>
                {isSelected && <Icon name="check" className="size-4 shrink-0 text-blue-brand" strokeWidth={2.6} />}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
