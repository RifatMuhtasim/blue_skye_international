import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { primaryServices, secondaryServices, servicePath } from '../content/services'
import { site, whatsappUrl } from '../content/site'
import { stock } from '../content/stockImages'
import { Icon, WhatsAppIcon } from './Icon'
import { StockImage } from './Images'
import { LogoOnDark } from './Logo'

const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const navItem = ({ isActive }: { isActive: boolean }) =>
  `relative px-4 py-2.5 text-[0.94rem] font-medium transition-colors hover:text-blue-brand after:absolute after:inset-x-4 after:-bottom-px after:h-px after:origin-left after:bg-navy after:transition-transform after:duration-300 ${
    isActive ? 'text-heading after:scale-x-100' : 'text-ink/80 after:scale-x-0'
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
    <header className="header-elevate sticky top-0 z-40 border-b border-line bg-navy-900/80 backdrop-blur-xl supports-[backdrop-filter]:bg-navy-900/60">
      {/* Top contact strip */}
      <div className="hidden bg-navy-900 text-[0.8rem] text-white/75 md:block">
        <div className="container-page flex h-9 items-center justify-between gap-6">
          <p>Business utilities, payments &amp; connectivity for UK businesses</p>
          <ul className="flex items-center gap-7">
            <li className="flex items-center gap-2">
              <Icon name="clock" className="size-3.5 text-sky-brand" />
              {site.hours.short}
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} className="flex items-center gap-2 transition-colors hover:text-white" rel="noopener" target="_blank">
                <WhatsAppIcon className="size-3.5 text-sky-brand" />
                WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.25rem]">
        <LogoOnDark className="h-7 w-auto sm:h-9 lg:h-10" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            <li ref={servicesRef} className="static">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((o) => !o)}
                className={`flex items-center gap-1.5 ${navItem({ isActive: servicesActive })}`}
              >
                Services
                <Icon name="chevron" className={`size-4 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {/* Full-width services panel */}
              <div id="services-menu" hidden={!servicesOpen} className="absolute inset-x-0 top-full border-t border-line bg-card shadow-(--shadow-lift)">
                <div className="container-page grid grid-cols-12 gap-10 py-10">
                  <div className="col-span-5">
                    <p className="eyebrow">Most popular</p>
                    <ul className="mt-5 grid grid-cols-1 gap-1">
                      {primaryServices.map((s) => (
                        <li key={s.slug}>
                          <Link to={servicePath(s.slug)} className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-surface">
                            <span className="grid size-11 shrink-0 place-items-center rounded-full text-blue-brand ring-1 ring-line group-hover:bg-white/10">
                              <Icon name={s.icon} className="size-5" />
                            </span>
                            <span>
                              <span className="block font-semibold text-heading">{s.shortName}</span>
                              <span className="mt-0.5 block text-sm leading-snug text-muted">{s.summary}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-3">
                    <p className="eyebrow">More services</p>
                    <ul className="mt-5 space-y-1">
                      {secondaryServices.map((s) => (
                        <li key={s.slug}>
                          <Link to={servicePath(s.slug)} className="flex items-center gap-3 rounded-xl p-3 font-semibold text-heading transition-colors hover:bg-surface">
                            <Icon name={s.icon} className="size-5 text-blue-brand" />
                            {s.shortName}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link to="/services" className="link mt-5 ml-3 inline-flex items-center gap-1.5 text-sm">
                      View all services <Icon name="arrow" className="size-4" />
                    </Link>
                  </div>
                  <div className="relative col-span-4 overflow-hidden rounded-(--radius-card) bg-navy text-white">
                    <StockImage image={stock.consultation} aspect={4 / 3} sizes="24rem" maxWidth={768} className="absolute inset-0 opacity-40" />
                    <div className="relative flex h-full flex-col justify-end bg-gradient-to-t from-navy via-navy/70 to-transparent p-7">
                      <p className="font-display text-3xl leading-tight">Not sure what you need?</p>
                      <p className="mt-2 text-sm text-white/75">Book a free, no-obligation chat with our team.</p>
                      <Link to="/contact/book-an-appointment" className="btn-light mt-5 min-h-11 self-start px-5 text-sm">
                        Book a consultation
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

        <div className="flex items-center gap-1 sm:gap-3">
          <a href={`tel:${site.phone.tel}`} className="hidden items-center gap-3 pr-2 xl:flex">
            <span className="grid size-10 place-items-center rounded-full ring-1 ring-line">
              <Icon name="phone" className="size-4 text-blue-brand" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">Call us</span>
              <span className="block font-semibold text-heading">{site.phone.display}</span>
            </span>
          </a>
          <a href={`tel:${site.phone.tel}`} className="hidden size-12 place-items-center rounded-full text-heading hover:bg-surface sm:grid xl:hidden">
            <Icon name="phone" className="size-5" />
            <span className="sr-only">Call us on {site.phone.display}</span>
          </a>
          <Link to="/contact/request-a-quote" className="btn-primary min-h-10 px-4 text-sm whitespace-nowrap sm:min-h-11 sm:px-6">
            Get a quote <Icon name="arrow" data-arrow className="hidden size-4 sm:block" />
          </Link>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-full text-heading hover:bg-surface lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="size-6" />
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <nav id="mobile-menu" aria-label="Mobile" hidden={!menuOpen} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-card lg:hidden">
        <div className="container-page py-6">
          <p className="eyebrow">Services</p>
          <ul className="mt-3">
            {[...primaryServices, ...secondaryServices].map((s) => (
              <li key={s.slug} className="border-b border-line">
                <NavLink to={servicePath(s.slug)} className="flex items-center gap-3 py-3.5 font-medium text-heading">
                  <Icon name={s.icon} className="size-5 text-blue-brand" />
                  {s.shortName}
                </NavLink>
              </li>
            ))}
          </ul>
          <ul className="mt-6">
            {[{ to: '/services', label: 'All services' }, ...navLinks].map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end className="block py-2.5 font-display text-3xl text-heading">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a href={`tel:${site.phone.tel}`} className="btn-outline w-full">
              <Icon name="phone" className="size-4" /> {site.phone.display}
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
