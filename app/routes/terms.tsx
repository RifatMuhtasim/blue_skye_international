import { Link } from 'react-router'
import { LegalPage } from '../components/LegalPage'
import { site } from '../content/site'
import { breadcrumbSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/terms'

const path = '/terms-and-conditions'

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Terms & Conditions | Blue Skye International',
    description: 'The terms that apply when you use the Blue Skye International website and request quotes for business utilities and services.',
    path,
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Terms & Conditions', path }])],
  })

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" path={path} updated="29 November 2026" intro="The terms for using our website and requesting quotes.">
      <h2>About these terms</h2>
      <p>
        These terms apply to your use of the {site.name} website. By using the site you agree to them. Separate terms apply
        to any service you choose to take out, and we will give you those before you agree.
      </p>

      <h2>Quotes</h2>
      <p>
        Quotes are free and carry no obligation. A quote is based on the information you provide and supplier pricing at
        the time, and may change if that information is incomplete or prices change before you accept.
      </p>

      <h2>Information on this website</h2>
      <p>
        We work hard to keep information on this site accurate and up to date, but it is for general guidance only and does
        not form an offer. Services are subject to availability and supplier eligibility checks.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Provide accurate information when you request a quote or appointment.</li>
        <li>Do not misuse the website, for example by attempting to gain unauthorised access or submitting spam.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>The content and branding on this website belong to {site.name} or its licensors and may not be copied without permission.</p>

      <h2>Liability</h2>
      <p>
        Nothing in these terms limits liability that cannot be limited by law. Otherwise, we are not liable for any loss
        arising from your use of the website or reliance on its general information.
      </p>

      <h2>Privacy</h2>
      <p>
        How we use your personal data is explained in our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of England and Wales.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  )
}
