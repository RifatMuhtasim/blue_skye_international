import { Link } from 'react-router'

export const CONSENT_KEY = 'bsi-cookie-consent'
export type Consent = 'accepted' | 'rejected'

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'accepted' || v === 'rejected' ? v : null
  } catch {
    return null
  }
}

/**
 * Runs inline in <head> before first paint: marks <html data-consent> when a choice is
 * already stored, which hides the banner via CSS (see app.css). Rendering the banner in
 * the prerendered HTML instead of after hydration avoids a late layout change.
 */
export const consentBootScript = `try{var c=localStorage.getItem('${CONSENT_KEY}');if(c)document.documentElement.dataset.consent=c}catch(e){}`

/** Re-show the banner, e.g. from the Cookie Policy page. */
export function openCookieSettings() {
  delete document.documentElement.dataset.consent
}

/**
 * UK GDPR / PECR cookie consent banner. The site currently sets no non-essential
 * cookies; when analytics or marketing tags are added, load them only after
 * readConsent() === 'accepted' (or on the 'bsi-consent' window event).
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
      className="fixed inset-x-3 bottom-3 z-50 max-w-xl rounded-(--radius-card) bg-white p-6 shadow-(--shadow-lift) ring-1 ring-line sm:right-auto sm:bottom-6 sm:left-6 sm:p-7"
    >
      <h2 className="text-2xl">Cookies on our website</h2>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
        We use essential cookies to make this site work. With your permission, we’d also like to use optional cookies to
        understand how the site is used and improve it. Read our{' '}
        <Link to="/cookie-policy" className="link">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
