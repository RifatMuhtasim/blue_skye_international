import type { ReactNode } from 'react'

/**
 * Visible marker for content the client still needs to supply (brief §12).
 * Search the codebase for <Placeholder to find every one.
 */
export function Placeholder({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      data-placeholder="client-content"
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-amber-700/50 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-amber-900 ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-600" />
      <span>
        <span className="sr-only">Placeholder: </span>
        {children}
      </span>
    </span>
  )
}
