import { Link } from 'react-router'
import type { Crumb } from '../lib/schema'

/** Visible breadcrumb trail; pair with breadcrumbSchema() in the route's meta. */
export function Breadcrumbs({ crumbs, tone = 'light', className = '' }: { crumbs: Crumb[]; tone?: 'light' | 'dark'; className?: string }) {
  const base = tone === 'dark' ? 'text-white/60' : 'text-muted'
  // Padding with a matching negative margin gives each crumb a 44px tap target without moving the layout.
  const link = `-my-3 inline-block py-3 transition-colors ${tone === 'dark' ? 'hover:text-white' : 'hover:text-heading'}`
  return (
    <nav aria-label="Breadcrumb" className={`text-[0.8125rem] font-medium ${base} ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={tone === 'dark' ? 'text-white' : 'text-heading'}>
                  {c.name}
                </span>
              ) : (
                <>
                  <Link to={c.path} className={link}>
                    {c.name}
                  </Link>
                  <span aria-hidden="true" className="opacity-40">/</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
