import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { primaryServices, servicePath } from '../content/services'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/not-found'

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Page Not Found | Blue Skye International',
    description: 'Sorry, we couldn’t find that page. Explore our business energy, card machine and broadband services, or contact our friendly team.',
    path: '/404',
    noindex: true,
  })

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center sm:py-28">
      <p className="font-display text-8xl text-blue-brand italic sm:text-9xl" aria-hidden="true">
        404
      </p>
      <h1 className="display-lg mt-4">Sorry, we can’t find that page</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
        The page may have moved, or the address might be mistyped. Try one of these instead:
      </p>
      <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
        {primaryServices.map((s) => (
          <li key={s.slug}>
            <Link to={servicePath(s.slug)} className="flex items-center gap-3 rounded-2xl p-4 text-left font-semibold text-heading ring-1 ring-line hover:bg-surface hover:ring-heading/30">
              <Icon name={s.icon} className="size-6 text-blue-brand" /> {s.shortName}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">
          Go to the home page
        </Link>
        <Link to="/contact" className="btn-outline">
          Contact us
        </Link>
      </div>
    </section>
  )
}
