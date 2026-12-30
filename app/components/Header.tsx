import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { primaryServices, secondaryServices, servicePath } from '../content/services'
import { site } from '../content/site'
import { Icon } from './Icon'
import { LogoOnDark } from './Logo'
import { QuoteLabel } from './QuoteLabel'

const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/guides', label: 'Guides' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const navItem = ({ isActive }: { isActive: boolean }) =>
  `nav-underline inline-flex h-9 items-center rounded-full px-3 text-[0.875rem] font-medium transition-colors ${
    isActive ? 'text-heading' : 'text-muted hover:text-heading'
  }`

export function Header() {
  const location = useLocation()
  const servicesRef = useRef<HTMLLIElement>(null)
  // Each menu remembers the page it was opened on, so it closes automatically on navigation.
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null)
  const [servicesOpenOn, setServicesOpenOn] = useState<string | null>(null)
  const menuOpen = menuOpenOn === location.pathname
  const servicesOpen = servicesOpenOn === location.pathname
  const setMenuOpen = (next: boolean | ((open: boolean) => boolean)) =>
    setMenuOpenOn((on) => ((typeof next === 'function' ? next(on === location.pathname) : next) ? location.pathname : null))
  const setServicesOpen = (next: boolean | ((open: boolean) => boolean)) =>
    setServicesOpenOn((on) => ((typeof next === 'function' ? next(on === location.pathname) : next) ? location.pathname : null))

  // Escape closes menus; clicking outside closes the services panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpenOn(null)
        setMenuOpenOn(null)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpenOn(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const servicesActive = location.pathname.startsWith('/services')

  return (
    <header className="header-elevate sticky top-0 z-40 border-b border-line bg-page/70 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <LogoOnDark className="h-7 w-auto sm:h-8" />

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              <li ref={servicesRef} className="relative">
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((o) => !o)}
                  className={`gap-1 ${navItem({ isActive: servicesActive || servicesOpen })}`}
                >
                  Services
                  <Icon name="chevron" className={`size-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {/* Services dropdown */}
                <div
                  id="services-menu"
                  data-open={servicesOpen || undefined}
                  inert={!servicesOpen}
                  className="menu-pop absolute top-full left-1/2 mt-3 w-[40rem] -translate-x-1/2 rounded-2xl bg-card p-2 shadow-(--shadow-lift) ring-1 ring-line"
                >
                  <div className="grid grid-cols-[1.35fr_1fr] gap-2">
                    <div className="p-2">
                      <p className="mono-label px-2 pt-1 pb-2">Most popular</p>
                      <ul>
                        {primaryServices.map((s) => (
                          <li key={s.slug}>
                            <Link to={servicePath(s.slug)} className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-surface">
                              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface text-blue-brand ring-1 ring-line transition-colors group-hover:text-sky-brand group-hover:ring-sky-brand/40">
                                <Icon name={s.icon} className="icon-nudge size-4.5" />
                              </span>
                              <span>
                                <span className="block text-[0.875rem] font-medium text-heading">{s.shortName}</span>
                                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{s.summary}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col rounded-xl bg-surface p-2 ring-1 ring-line">
                      <p className="mono-label px-2 pt-1 pb-2">More services</p>
                      <ul>
                        {secondaryServices.map((s) => (
                          <li key={s.slug}>
                            <Link to={servicePath(s.slug)} className="flex items-center gap-3 rounded-lg p-2 text-[0.875rem] font-medium text-heading transition-colors hover:bg-surface">
                              <Icon name={s.icon} className="size-4.5 text-blue-brand" />
                              {s.shortName}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex flex-col items-start gap-1.5 border-t border-line px-2 pt-3 pb-1">
                        <Link to="/services" className="link-arrow text-[0.8125rem]">
                          All services <Icon name="arrow" className="size-3.5" />
                        </Link>
                        <Link to="/contact/book-an-appointment" className="link-arrow text-[0.8125rem]">
                          Book a free consultation <Icon name="arrow" className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={navItem}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <span aria-hidden="true" className="mx-2 hidden h-4 w-px bg-line lg:block" />

          <a
            href={`tel:${site.phone.tel}`}
            className="hidden h-9 items-center gap-2 rounded-full px-3 text-[0.875rem] font-medium text-muted transition-colors hover:text-heading xl:inline-flex"
          >
            <Icon name="phone" className="size-4" />
            {site.phone.display}
          </a>
          <a href={`tel:${site.phone.tel}`} className="hidden size-11 place-items-center rounded-full text-heading hover:bg-surface sm:grid xl:hidden">
            <Icon name="phone" className="size-4.5" />
            <span className="sr-only">Call us on {site.phone.display}</span>
          </a>
          <Link to="/contact/request-a-quote" className="btn-quote min-h-11 px-3.5 text-[0.8125rem] sm:min-h-9">
            <QuoteLabel />
            <Icon name="arrow" data-arrow className="hidden size-3.5 sm:block" />
          </Link>
          <button
            type="button"
            className="-mr-1.5 grid size-11 place-items-center rounded-full text-heading hover:bg-surface lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="size-5" />
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        data-open={menuOpen || undefined}
        inert={!menuOpen}
        className="menu-slide absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-y border-line bg-page pb-[env(safe-area-inset-bottom)] shadow-(--shadow-lift) lg:hidden"
      >
        <div className="container-page py-6">
          <p className="mono-label">Services</p>
          <ul className="mt-3">
            {[...primaryServices, ...secondaryServices].map((s, i) => (
              <li key={s.slug} className="menu-item border-b border-line" style={{ '--i': i } as CSSProperties}>
                <NavLink to={servicePath(s.slug)} className="flex items-center gap-3 py-3.5 text-[0.9375rem] font-medium text-heading">
                  <Icon name={s.icon} className="size-4.5 text-blue-brand" />
                  {s.shortName}
                </NavLink>
              </li>
            ))}
          </ul>
          <ul className="mt-6">
            {[{ to: '/services', label: 'All services' }, ...navLinks].map((l, i) => (
              <li key={l.to} className="menu-item" style={{ '--i': i + 8 } as CSSProperties}>
                <NavLink to={l.to} end className="block py-2.5 text-2xl font-semibold tracking-[-0.02em] text-heading">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="menu-item mt-8 [--i:12]">
            <a href={`tel:${site.phone.tel}`} className="btn-outline btn-lg w-full">
              <Icon name="phone" className="size-4" /> {site.phone.display}
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
