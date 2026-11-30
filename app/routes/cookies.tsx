import { LegalPage } from '../components/LegalPage'
import { CONSENT_KEY, openCookieSettings } from '../components/CookieBanner'
import { breadcrumbSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/cookies'

const path = '/cookie-policy'

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Cookie Policy | Blue Skye International',
    description: 'Which cookies and similar technologies the Blue Skye International website uses, and how to change your cookie choices at any time.',
    path,
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Cookie Policy', path }])],
  })

export default function Cookies() {
  return (
    <LegalPage title="Cookie Policy" path={path} updated="29 November 2026" intro="Which cookies we use and how to control them.">
      <h2>What are cookies?</h2>
      <p>
        Cookies are small files stored on your device when you visit a website. Similar technologies, such as local storage,
        work in a similar way. We call them all “cookies” in this policy.
      </p>

      <h2>Essential cookies</h2>
      <p>These are needed for the website to work and cannot be switched off. We currently use:</p>
      <ul>
        <li>
          <strong>{CONSENT_KEY}</strong> (local storage) — remembers your cookie choice so we don’t ask again. Kept until you
          clear your browser storage.
        </li>
      </ul>

      <h2>Optional cookies</h2>
      <p>
        We do not currently use any analytics or marketing cookies. If we add them in future, we will update this policy and
        only use them if you choose “Accept optional cookies”.
      </p>

      <h2>Third-party services</h2>
      <p>
        Some images on this site are loaded from an external image service, and the WhatsApp button opens WhatsApp, which
        has its own privacy and cookie policies.
      </p>

      <h2>Changing your choice</h2>
      <p>You can change your cookie choice at any time.</p>
      <p>
        <button
          type="button"
          className="btn-outline mt-2"
          onClick={openCookieSettings}
        >
          Change cookie settings
        </button>
      </p>
    </LegalPage>
  )
}
