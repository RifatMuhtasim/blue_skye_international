import { Link } from 'react-router'
import type { Crumb } from '../lib/schema'

/** Visible breadcrumb trail; pair with breadcrumbSchema() in the route's meta. */
export function Breadcrumbs({ crumbs, tone = 'light' }: { crumbs: Crumb[]; tone?: 'light' | 'dark' }) {
  const base = tone === 'dark' ? 'text-white/65' : 'text-muted'
  const link = tone === 'dark' ? 'hover:text-white underline-offset-4 hover:underline' : 'hover:text-blue-brand underline-offset-4 hover:underline'
  return (
    <nav aria-label="Breadcrumb" className={`text-xs font-semibold tracking-[0.14em] uppercase ${base}`}>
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
                  <span aria-hidden="true" className="opacity-50">—</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
