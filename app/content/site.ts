/**
 * Business details used across the site (header, footer, contact page, schema).
 * Keep name, phone and address identical everywhere for local SEO (NAP consistency).
 *
 * PLACEHOLDER values are marked with `placeholder: true` or a TODO comment and are
 * listed in README.md → "Placeholders to replace".
 */
export const SITE_URL = 'https://www.blueskyeint.com'

export const site = {
  name: 'Blue Skye International',
  shortName: 'Blue Skye',
  tagline: 'Business utilities, payments and connectivity — sorted in one place.',
  description:
    'Blue Skye International helps UK businesses save time and money on utilities, payments and connectivity — all from one friendly team.',
  foundingYear: 2026,
  email: 'info@blueskyeint.com',
  phone: { display: '020 3996 4899', tel: '+442039964899' },
  mobile: { display: '07881 361499', tel: '+447881361499' },
  whatsapp: {
    display: '+44 7881 361499',
    number: '447881361499',
    message: "Hi Blue Skye, I'd like to find out more about your business services.",
  },
  // TODO(client): business address not yet supplied (brief §12 item 3).
  address: {
    placeholder: true,
    streetAddress: '',
    addressLocality: '',
    postalCode: '',
    addressRegion: '',
    addressCountry: 'GB',
  },
  // TODO(client): company registration number for the footer (brief §12 item 8).
  companyNumber: null as string | null,
  // TODO(client): add any other social media profile URLs (brief §12 item 7).
  socials: [{ name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597047194953' }] as { name: string; url: string }[],
  hours: {
    display: 'Monday to Friday, 9:00am – 6:00pm',
    short: 'Mon–Fri 9am–6pm',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
} as const

const { streetAddress, addressLocality, postalCode } = site.address
/** One-line business address, or an empty string until the client supplies it. */
export const addressLine = [streetAddress, addressLocality, postalCode].filter(Boolean).join(', ')

export const whatsappUrl = (message: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
