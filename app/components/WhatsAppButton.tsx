import { whatsappUrl } from '../content/site'
import { WhatsAppIcon } from './Icon'

/** Floating WhatsApp chat button shown on every page (brief §8). */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener"
      className="enter fixed right-4 bottom-4 z-30 flex min-h-12 [--enter:10] items-center gap-2.5 rounded-full bg-whatsapp py-2.5 pr-5 pl-3 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgb(0_0_0/0.75)] ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
      <span className="sr-only sm:hidden">Chat with us on WhatsApp</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
