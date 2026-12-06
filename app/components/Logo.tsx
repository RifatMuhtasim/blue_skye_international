import { Link } from 'react-router'
import logo from '../media/blue_skye_logo.png?w=220;440&format=avif;webp;png&as=picture'
import logoOnDark from '../media/blue_skye_logo_on_dark.png?w=220;440&format=avif;webp;png&as=picture'
import { LocalImage } from './Images'

export function Logo({ className = 'h-7 w-auto sm:h-9 lg:h-10' }: { className?: string }) {
  return (
    <Link to="/" className="tap-expand inline-flex shrink-0 items-center rounded-md" aria-label="Blue Skye International — home">
      <LocalImage picture={logo} alt="" sizes="220px" className={className} priority />
    </Link>
  )
}

export function LogoOnDark({ className = 'h-10 w-auto' }: { className?: string }) {
  // Transparent reversed artwork (white "BLUE" + "International", brand sky-blue "SKYE") for dark surfaces.
  return (
    <Link to="/" className="tap-expand inline-flex shrink-0 items-center rounded-md" aria-label="Blue Skye International — home">
      <LocalImage picture={logoOnDark} alt="" sizes="220px" className={className} />
    </Link>
  )
}
