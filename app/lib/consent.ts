/** Cookie consent storage shared by the banner, the Cookie Policy page and the document head. */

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
