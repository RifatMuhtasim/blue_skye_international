import { Link } from 'react-router'
import logo from '../media/blue_skye_logo.png?w=220;440&format=avif;webp;png&as=picture'
import { LocalImage } from './Images'

export function Logo({ className = 'h-7 w-auto sm:h-9 lg:h-10' }: { className?: string }) {
  return (
    <Link to="/" className="inline-flex shrink-0 items-center rounded-md" aria-label="Blue Skye International — home">
      <LocalImage picture={logo} alt="" sizes="220px" className={className} priority />
    </Link>
  )
}

export function LogoOnDark({ className = 'h-9 w-auto' }: { className?: string }) {
  // The logo artwork is designed for light backgrounds, so place it on a white pill in dark areas.
  return (
    <span className="inline-flex rounded-lg bg-white px-4 py-3">
      <LocalImage picture={logo} alt="Blue Skye International" sizes="220px" className={className} />
    </span>
  )
}
