import type { ReactNode, RefObject } from 'react'
import { Link } from 'react-router'
import { site } from '../../content/site'
import { Icon } from '../Icon'

export function SuccessMessage({
  title,
  children,
  successRef,
}: {
  title: string
  children: ReactNode
  successRef: RefObject<HTMLDivElement | null>
}) {
  return (
    <div ref={successRef} tabIndex={-1} role="status" className="enter rounded-(--radius-card) bg-surface p-8 sm:p-10">
      <span className="grid size-14 place-items-center rounded-full bg-sky-brand text-navy-900">
        <Icon name="check" className="size-7" strokeWidth={2.5} />
      </span>
      <h2 className="mt-6 text-3xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted">{children}</div>
      <p className="mt-6">
        <Link to="/" className="link">
          Back to the home page
        </Link>
      </p>
    </div>
  )
}

export function SubmitError() {
  return (
    <p role="alert" className="rounded-xl border-2 border-danger bg-danger-surface p-4 font-semibold text-danger">
      Sorry, something went wrong sending your form. Please try again, or call us on{' '}
      <a href={`tel:${site.phone.tel}`} className="underline">
        {site.phone.display}
      </a>
      .
    </p>
  )
}

export function PrivacyNote() {
  return (
    <>
      I agree that {site.name} can contact me about this enquiry by phone, email or WhatsApp. I have read the{' '}
      <Link to="/privacy-policy" className="link">
        Privacy Policy
      </Link>
      .
    </>
  )
}
