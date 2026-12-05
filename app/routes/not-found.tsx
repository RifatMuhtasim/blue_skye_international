import { Link } from 'react-router'
import { GridBackdrop } from '../components/GridBackdrop'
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
    <section className="relative isolate container-page py-20 text-center sm:py-28">
      <GridBackdrop variant="center" />
      <p className="enter text-[5rem] leading-none font-[560] tracking-[-0.05em] text-blue-brand sm:text-[7rem]" aria-hidden="true">
        404
      </p>
      <h1 className="display-lg enter mt-4 [--enter:1]">Sorry, we can’t find that page</h1>
      <p className="enter mx-auto mt-5 max-w-xl text-lg text-muted [--enter:2]">
        The page may have moved, or the address might be mistyped. Try one of these instead:
      </p>
      <ul className="enter mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2 [--enter:3]">
        {primaryServices.map((s) => (
          <li key={s.slug}>
            <Link to={servicePath(s.slug)} className="flex items-center gap-3 rounded-2xl p-4 text-left font-semibold text-heading ring-1 ring-line hover:bg-surface hover:ring-sky-brand/50">
              <Icon name={s.icon} className="size-6 text-blue-brand" /> {s.shortName}
            </Link>
          </li>
        ))}
      </ul>
      <div className="enter mt-10 flex flex-col justify-center gap-3 sm:flex-row [--enter:4]">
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
