import type { ReactNode } from 'react'

/**
 * Visible marker for content the client still needs to supply (brief §12).
 * Search the codebase for <Placeholder to find every one.
 */
export function Placeholder({ children, className = '', tone = 'dark' }: { children: ReactNode; className?: string; tone?: 'dark' | 'light' }) {
  const colours =
    tone === 'light' ? 'border-amber-800/40 bg-amber-100 text-amber-900' : 'border-amber-300/45 bg-amber-300/10 text-amber-200'
  return (
    <span
      data-placeholder="client-content"
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-0.5 text-xs font-semibold tracking-wide ${colours} ${className}`}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${tone === 'light' ? 'bg-amber-600' : 'bg-amber-300'}`} />
      <span>
        <span className="sr-only">Placeholder: </span>
        {children}
      </span>
    </span>
  )
}
