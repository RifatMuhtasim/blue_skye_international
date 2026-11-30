import { Link } from 'react-router'
import { LegalPage } from '../components/LegalPage'
import { site } from '../content/site'
import { breadcrumbSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/privacy'

const path = '/privacy-policy'

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Privacy Policy | Blue Skye International',
    description: 'How Blue Skye International collects, uses and protects your personal data under UK GDPR, including quote requests and uploaded bills.',
    path,
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path }])],
  })

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" path={path} updated="29 November 2026" intro="How we collect, use and protect your personal information.">
      <h2>Who we are</h2>
      <p>
        {site.name} (“we”, “us”, “our”) is the controller of the personal data described in this policy. You can contact us
        at <a href={`mailto:${site.email}`}>{site.email}</a> or on {site.phone.display}.
      </p>

      <h2>What information we collect</h2>
      <ul>
        <li>Contact details you give us, such as your name, business name, phone number, email address and postcode.</li>
        <li>Information about your business services, such as current suppliers, contract end dates and bills you upload.</li>
        <li>Appointment details, such as your preferred date and time.</li>
        <li>Messages you send us by form, email, phone or WhatsApp.</li>
        <li>Basic technical information needed to run this website securely.</li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To prepare and email you the quotes you request (lawful basis: steps prior to entering a contract).</li>
        <li>To respond to your enquiries and arrange appointments (lawful basis: legitimate interests).</li>
        <li>To arrange services you choose with suppliers (lawful basis: contract).</li>
        <li>To meet our legal and regulatory obligations (lawful basis: legal obligation).</li>
      </ul>
      <p>We will only send you marketing if you have agreed to it, and you can opt out at any time.</p>

      <h2>Uploaded bills</h2>
      <p>
        Bills you upload are used only to prepare your quote. They are stored securely, accessed only by staff who need them
        and deleted when they are no longer needed for that purpose.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share your information with energy, telecoms, payment and other suppliers only when needed to prepare a quote or
        arrange a service you have asked for, and with service providers who help us run our business (such as email and IT
        providers) under appropriate contracts. We never sell your data.
      </p>

      <h2>How long we keep it</h2>
      <p>We keep personal data only for as long as necessary for the purposes above, or as required by law.</p>

      <h2>Your rights</h2>
      <p>
        Under UK data protection law you have the right to access, correct or delete your data, to object to or restrict
        how we use it, and to data portability. To use these rights, contact us. You also have the right to complain to
        the Information Commissioner’s Office (ICO) at <a href="https://ico.org.uk" rel="noopener">ico.org.uk</a>.
      </p>

      <h2>Cookies</h2>
      <p>
        See our <Link to="/cookie-policy">Cookie Policy</Link> for how we use cookies.
      </p>
    </LegalPage>
  )
}
