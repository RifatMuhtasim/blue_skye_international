import { Link } from 'react-router'
import { CONSENT_KEY, type Consent } from '../lib/consent'

/**
 * UK GDPR / PECR cookie consent banner. The site currently sets no non-essential
 * cookies; when analytics or marketing tags are added, load them only after
 * readConsent() === 'accepted' (app/lib/consent.ts) (or on the 'bsi-consent' window event).
 */
export function CookieBanner() {
  const choose = (value: Consent) => {
    try {
      localStorage.setItem(CONSENT_KEY, value)
    } catch {
      /* storage unavailable — choice applies to this page view only */
    }
    document.documentElement.dataset.consent = value
    window.dispatchEvent(new CustomEvent('bsi-consent', { detail: value }))
  }

  return (
    <section
      id="cookie-banner"
      aria-label="Cookie consent"
      className="fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-50 max-w-md rounded-(--radius-panel) bg-card p-5 shadow-(--shadow-lift) ring-1 ring-line sm:right-auto sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:left-[max(1.5rem,env(safe-area-inset-left))] sm:p-6"
    >
      <h2 className="text-[1.125rem] tracking-[-0.02em]">Cookies on our website</h2>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
        We use essential cookies to make this site work. With your permission, we’d also like to use optional cookies to
        understand how the site is used and improve it. Read our{' '}
        <Link to="/cookie-policy" className="link">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button type="button" className="btn-primary" onClick={() => choose('accepted')}>
          Accept optional cookies
        </button>
        <button type="button" className="btn-outline" onClick={() => choose('rejected')}>
          Reject optional cookies
        </button>
      </div>
    </section>
  )
}
