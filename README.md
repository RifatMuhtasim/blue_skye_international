# Blue Skye International — marketing website

Marketing website for **Blue Skye International** ([blueskyeint.com](https://www.blueskyeint.com)), built from
`Blue_Skye_International_Website_Brief.md` (the single source of truth for content, services and compliance rules; it is confidential and kept out of this repository).

- **Stack:** React 19 + TypeScript + Tailwind CSS v4, built with Vite through **React Router (framework mode)**.
- **Rendering:** every page is **prerendered to static HTML** at build time (`ssr: false` + `prerender`), so search
  engines get the full content, meta tags and JSON-LD without running JavaScript. React then hydrates for the menu,
  forms and cookie banner.
- **Hosting:** Cloudflare Workers static assets (`wrangler.jsonc`). Output is plain static files in `build/client/`,
  so it also works on Cloudflare Pages or any static host.

## Running the site

Requires Node.js 22.22+.

```bash
npm install
npm run dev          # development server at http://localhost:5173
npm run build        # prerender all pages to build/client (+ 404.html and sitemap.xml)
npx wrangler dev     # serve build/client exactly as Cloudflare will, at http://localhost:8787
npm run typecheck    # React Router type generation + TypeScript
npm run lint         # oxlint — any warning fails
npm run check:seo    # after a build: one <h1>, title ≤60, description ≤155, canonical, OG/Twitter, JSON-LD, alt text
npm run test:smoke   # after a build: opens every page in headless Chrome — console/hydration errors, status codes, broken links
npm run test:lighthouse  # after a build: Lighthouse CI (accessibility, SEO, best practices, CLS) — see lighthouserc.json
npm run check        # everything above in order (type check → lint → build → SEO → smoke test)
```

The smoke test and Lighthouse need Google Chrome or Chromium; set `CHROME_PATH` if it isn't found automatically.

### Deploying to Cloudflare

**Automatic (CI/CD with GitHub Actions).** `.github/workflows/ci-cd.yml` runs on every push and pull request:

| Job | Runs on | What it does |
| --- | --- | --- |
| **Quality checks** | every push and PR | `npm ci` → type check → strict lint → build → SEO checks → browser smoke test; saves the build |
| **Lighthouse** | after quality checks | Lighthouse CI on 4 key pages; fails if accessibility or SEO < 95, best practices < 90 or CLS ≥ 0.1 (performance < 85 is a warning). Reports are saved as a run artifact |
| **Deploy** | pushes to `main` only, after both pass | uploads the *same tested build* to Cloudflare with `wrangler deploy` |

Feature branches and pull requests are checked but never deployed. To re-deploy by hand, open the **Actions** tab →
**CI/CD** → *Run workflow* on `main`.

One-time setup: in GitHub go to **Settings → Secrets and variables → Actions → New repository secret** and add:

| Secret | Where to find it |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → **Workers & Pages** → *Account ID* (right-hand sidebar) |
| `CLOUDFLARE_API_TOKEN` | Cloudflare dashboard → **My Profile → API Tokens → Create Token** → template **Edit Cloudflare Workers** |

**Manual (from your computer):**

```bash
npx wrangler login
npm run deploy       # builds, then `wrangler deploy`
```

Then, in the Cloudflare dashboard:

1. Add the custom domain `www.blueskyeint.com` to the Worker.
2. Create a **Redirect Rule** on the zone so `blueskyeint.com/*` → `https://www.blueskyeint.com/$1` (301). This keeps one
   canonical host, matching the canonical URLs in the HTML and sitemap.
3. Turn on **Always Use HTTPS**.
4. Submit `https://www.blueskyeint.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

Cloudflare reads `public/_headers` (security and caching headers) and `public/_redirects` (old-URL redirects).
Unknown URLs are served `404.html` with a real 404 status (`not_found_handling: "404-page"`).

## Project structure

```
app/
  root.tsx                 HTML shell: header, footer, WhatsApp button, cookie banner, skip link
  routes.ts                URL → page mapping
  routes/                  one file per page (home, about, services, service, faq, contact, quote, booking, legal, 404)
  content/                 ✏️  all editable content
    site.ts                name, phone numbers, email, WhatsApp, address, opening hours, company number, socials
    services.ts            the 7 services: copy, benefits, FAQs, SEO titles/descriptions, related services
    faqs.ts                general FAQs (also emitted as FAQPage schema)
    team.ts                leadership team and photos
    testimonials.ts        customer testimonials
    stockImages.ts         every temporary stock photo (Unsplash) in one list
    paths.ts               list of prerendered URLs (used for prerendering and the sitemap)
  components/              header, footer, page sections, image helpers, icons
  components/forms/        quote, contact and booking forms, validation and the submit stub
  lib/seo.ts               title/description/canonical/Open Graph/Twitter tags for every page
  lib/schema.ts            JSON-LD: Organization, LocalBusiness, Service, FAQPage, BreadcrumbList
  media/                   logo and team photos (converted to AVIF/WebP at build time)
public/                    favicons, social image, robots.txt, _headers, _redirects, web font
scripts/                   postbuild (404 + sitemap), SEO checker, brand asset generator
```

## Pages

| URL | Page |
| --- | --- |
| `/` | Home: hero, primary services, why choose us, who we help, how it works, testimonials, booking CTA |
| `/about` | Story, values, leadership team |
| `/services` | All seven services |
| `/services/business-utilities`, `/services/change-of-tenancy`, `/services/card-machines`, `/services/telephone-broadband`, `/services/epos-systems`, `/services/website-design`, `/services/social-media-management` | Service detail pages |
| `/faq` | FAQs |
| `/contact` | Contact details and contact form |
| `/contact/request-a-quote` | Request a Quote form (`?service=card-machines` pre-ticks a service) |
| `/contact/book-an-appointment` | Appointment request form |
| `/privacy-policy`, `/cookie-policy`, `/terms-and-conditions` | Legal templates |

To add a page: create `app/routes/<name>.tsx` with a `meta` export that uses `buildMeta()`, register it in
`app/routes.ts`, and add its URL to `app/content/paths.ts` so it is prerendered and added to the sitemap.

To add a guide or industry page: add its slug to `GUIDE_SLUGS` or `INDUSTRY_SLUGS` in `app/content/paths.ts`, its short
details to `app/content/links.ts`, its text to `app/content/guides.ts` or `industries.ts`, and its main keyword to
`TARGETS` in `scripts/check-seo.ts`. `SEO_KEYWORDS.md` lists the dates when guides need re-checking.

## Placeholders to replace

Details still waiting on the client are **hidden from visitors** and appear automatically once they are filled in.
`npm run check:seo` fails if a placeholder badge reaches a built page. The exception is the
“Template — to be reviewed” notice on the legal pages, which stays visible until item 9 is done. In code, search for `TODO(client)`.

| # | Item (brief §12) | Where to change it |
| --- | --- | --- |
| 1 | **A. H. Rahi’s photo** — `app/media/ah_rahi.png` is currently an exact copy of `shihab.png`, so a placeholder is shown | Replace the file, then restore the import in `app/content/team.ts` (instructions in the comment) |
| 2 | **Business address** | `app/content/site.ts` → `address`. The footer, Contact page, About page and LocalBusiness schema pick it up automatically. |
| 3 | **Customer testimonials** | `app/content/testimonials.ts` — replace the entries and remove `placeholder: true`. The home page section stays hidden until then |
| 4 | **Company registration number** | `app/content/site.ts` → `companyNumber` |
| 5 | **Social media links** | `app/content/site.ts` → `socials` (also added to the Organization schema as `sameAs`) |
| 6 | **Brand fonts** | Put the `.woff2` files in `public/fonts/`, then update `@font-face`, `--font-sans` / `--font-display` in `app/app.css` and the preloads in `app/root.tsx`. Plus Jakarta Sans is used until then. |
| 7 | **Stock photos** | `app/content/stockImages.ts` (see below) |
| 8 | **Logo** | `app/media/blue_skye_logo.png` is the supplied logo. If it changes, replace it and run `npx tsx scripts/generate-brand-assets.ts` to regenerate the favicons, `public/logo.png` and the social image `public/og-default.jpg`. An SVG logo would be sharper. |
| 9 | **Legal pages** | `app/routes/privacy.tsx`, `cookies.tsx`, `terms.tsx` are templates and must be reviewed by the client’s legal adviser |
| 10 | **Form backend and spam protection** | See “Connecting the forms” below |

### Replacing stock photos

All stock images are temporary Unsplash photos, served as AVIF/WebP from the Unsplash CDN and listed in
`app/content/stockImages.ts` with their alt text. To swap one:

- **Another Unsplash photo:** change its `id` (the part after `photo-` in the image URL) and update the `alt` text.
- **Your own photo:** add the file to `app/media/`, import it with
  `import photo from '../media/shopfront.jpg?w=480;768;1080&format=avif;webp;jpg&as=picture'`, and render
  `<LocalImage picture={photo} alt="…" sizes="…" />` instead of `<StockImage …>` in the component that uses it.
  Local images are optimised at build time and no longer depend on Unsplash.

When no stock images remain, remove `https://images.unsplash.com` from the `preconnect` in `app/root.tsx`, the hero
preload in `app/routes/home.tsx` and `img-src` in `public/_headers`.

## Connecting the forms

The Request a Quote, Contact and Booking forms are **front end only** for now. They validate in the browser (with an
accessible error summary), include a honeypot field for bots, and show a success message, but **submissions are not
sent anywhere yet**.

To connect them, edit `app/components/forms/submit.ts`. The recommended setup on Cloudflare:

1. Add a Worker route (e.g. `POST /api/forms/:name`) that receives the `FormData`.
2. Add **Cloudflare Turnstile** for spam protection: render the widget in `SpamProtectionSlot`
   (`app/components/forms/fields.tsx`) and verify the token in the Worker. `_headers` already allows
   `challenges.cloudflare.com`.
3. Store uploaded bills in a **private** R2 bucket, used only to prepare quotes (brief §11).
4. Email the enquiry to `info@blueskyeint.com` and send a confirmation to the customer.
5. Validate every field again on the server, using the same rules as `app/components/forms/validation.ts`.

## Card machine rates

The Card Machines page (and the packages tab on the EPOS page) lists hardware, rentals and card rates from
the partner rate card *UK ASIA Merchant Solutions.pdf*, supplied 30 November 2026.

- **Where:** `app/content/cardMachines.ts`, which holds terminals, EPOS/smart POS bundles and online payment plans.
  It's rendered by `app/components/MachineCatalogue.tsx`, with logo-free device illustrations in
  `app/components/DeviceArt.tsx`.
- **Updating rates:** edit the data file and change `RATES_UPDATED`. The footnote, the "total over 18 months"
  figures, the compare table and the `OfferCatalog` structured data all update automatically.
- **Rules agreed with the client:**
  - Prices *are* shown on these pages, overriding brief §2.2 at the client's request.
  - Device model names are shown (PAX, Ingenico, Sunmi, Castle).
  - Acquirer and partner names (and branded product names) are deliberately left out.
  - Merchant cash advance is not included.
  - The rate card's internal "seller floor / ceiling / target" bands and its Republic of Ireland pricing are left out.
- **"Get a quote for this plan"** opens the quote form with the service ticked and the plan pre-filled
  (`?plan=<id>`).
- **Client to confirm:**
  - that card rates such as "Debit card: 0.4" mean 0.4% per transaction, as the site currently shows
  - whether rentals include VAT
  - which plans have no published card rates (they show "Card rates confirmed in your quote")
  - real product photos to replace the illustrations

## SEO and accessibility checklist

- Every page has one `<h1>`, a unique title (≤60 characters), a meta description (≤155 characters), a canonical URL,
  Open Graph and Twitter tags. `buildMeta()` stops the build if a title or description is too long, and
  `npm run check:seo` re-checks the built HTML.
- Each page targets one main keyword. The research, the keyword map and the terms deliberately avoided are in
  `SEO_KEYWORDS.md`; `npm run check:seo` checks the main keyword is in the title, H1 and description.
- JSON-LD: WebSite (site name) on Home, Organization and LocalBusiness (with opening hours) on Home and Contact, Service on every service page,
  FAQPage on the FAQ and service pages, and BreadcrumbList on all inner pages.
- `sitemap.xml` is generated on every build from `app/content/paths.ts`. Only guides have a
  `lastmod`, taken from their `updated` date. `robots.txt` points to it.
- UK English, `lang="en-GB"`, and the same name, phone and email everywhere (footer, contact page and schema).
- WCAG 2.2 AA: skip link, landmarks, visible focus rings, touch targets of 36px or more (40–48px on main actions), labelled form fields with linked
  errors, `prefers-reduced-motion` support and colour contrast checked for the brand palette. Brand sky blue `#00adf1`
  is used for accents and on dark backgrounds only, because it fails contrast as small text on white.
- Performance: prerendered HTML, a self-hosted preloaded font with a size-matched fallback, AVIF/WebP images with
  explicit dimensions and lazy loading, a preloaded hero image, and no UI libraries.

Last local Lighthouse run (mobile, simulated slow 4G, served by `wrangler dev`): Performance 92–93, Accessibility
100, Best Practices 100, SEO 100 on Home, Services, Card Machines and Change of Tenancy. CLS is under 0.01. LCP is
2.7–2.9 s, over the 2.5 s target. Most of it is render delay from the blocking stylesheet and the two preloaded
web fonts on the simulated connection. Re-check on the live Cloudflare domain. Options if it stays high: drop the
serif display font, or switch it to `font-display: optional`.

## Design system

- **Colours** (`app/app.css` → `@theme`): a dark theme built on the logo's sky blue. Deep navy page `#07111f`,
  alternating bands `#0a1726` and cards `#0e1c30`; brand navy `#0b2240` for feature surfaces (heroes, "How it
  works", call-to-action panels); logo sky `#00adf1` for primary buttons (with navy text, 7.5:1), icons and accent
  words; lighter sky `#4cc3f5` for links and eyebrows. No violet. Each token's contrast ratio is noted beside it.
- **Style:** a modern product-site layout — one sans family, generous space, sections on a single canvas separated
  by hairlines, framed visuals, hairline-divided grids and small monospace labels.
- **Type:** Plus Jakarta Sans for everything (self-hosted, preloaded). Headings (`display-xl`, `display-lg`,
  `display-md`, `statement`) are weight 560 with tight tracking; an accent phrase per heading is set upright in the
  brand sky. Small labels use the system monospace (`eyebrow`, `mono-label`).
- **Layout patterns** (`app/components/Sections.tsx`): `SectionHeading` (title left, intro and link right),
  `PageHero` (text left, framed photo or custom `aside` right, optional full-width `footer` row), `NextLinks`
  (hairline-divided onward links), `StepTimeline` (dots on a line), `WhyChooseUs` (photo with a floating quote,
  numbered reasons), `Testimonials` (large quote cards) and `CtaBand` (navy panel with a photo on the right).
  Photos keep their established positions: hero photos on the right, the home hero photo full-bleed behind the
  headline and quick quote, service photos alternating sides on the home page.
- **Service pages** (`app/routes/service.tsx`): hero with the photo (or drawn devices) on the right and a
  highlights or price row, a sticky "On this page" menu (`SectionNav`), then Overview → What we offer (2×2 grid) →
  Benefits (photo left) → By business type → How it works → Buying guide → FAQs → quick quote → related services. Each section's
  content lives in `app/content/services.ts` (`tagline`, `highlights`, `options`, `sectors`, `steps`, `considerations`, `faqs`).
- **Blueprint grid** (`app/components/GridBackdrop.tsx`): hero and call-to-action surfaces carry a fine sky-blue
  grid that fades out from a focal point, with light pulses running along the grid lines and a few glowing
  intersections. Content sections stay clean. Pick a preset per surface: `hero`, `photo`, `band`, `panel`,
  `product`, `footer`, `center`.
- **Motion:** hero content fades up in sequence on load (`enter` with `[--enter:n]`), hero photos settle from a
  slight zoom, sections and cards fade up as they scroll into view and cascade left to right (`reveal`), timeline
  steps draw a sky line (`step-line`), glows drift slowly and product renders float. All CSS (scroll-driven
  animations, no JavaScript), transform and opacity only, and switched off for `prefers-reduced-motion`. Sections
  that contain scroll animations use `overflow-clip`, not `overflow-hidden`, because a hidden-overflow box becomes
  the animations' scroll container and stops them.
- **Components:** compact pill buttons (`btn-primary`, `btn-light`, `btn-outline`, `btn-outline-light`, plus
  `btn-lg` for forms), `link-arrow` ("Learn more →") links, `card` and `panel` surfaces with hairline edges, 12px card
  and 16px panel radius.

## Compliance notes (brief §11)

- Prices appear only on the Card Machines and EPOS pages, from the client-supplied rate card (see “Card machine rates”).
- No savings figures or “cheapest” claims. Copy uses general wording such as “competitive rates from trusted
  suppliers”.
- No acquirer or partner names for card machines or EPOS (exception: the home page “Partners in our team” strip, added at the client’s request). Hardware model names are shown on the price lists at the client’s request.
- Every form has a required consent checkbox linking to the Privacy Policy.
- The cookie banner offers equal Accept and Reject options. The site sets no optional cookies today. Load any future
  analytics only after `readConsent() === 'accepted'` (`app/components/CookieBanner.tsx`).
