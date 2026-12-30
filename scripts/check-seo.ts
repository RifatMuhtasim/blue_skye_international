/**
 * Checks every prerendered page in build/client for SEO basics.
 * Usage: npm run build && npm run check:seo
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const OUT = 'build/client'
const files: string[] = []
const walk = (dir: string) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (f.endsWith('.html') && !f.startsWith('__')) files.push(p)
  }
}
walk(OUT)

/** Words from each page's main keyword that must appear in its title, H1 and description (see SEO_KEYWORDS.md). */
const TARGETS: Record<string, string[]> = {
  '/index.html': ['business', 'card machines'],
  '/services/business-utilities/index.html': ['business', 'energy|electricity', 'restaurants', 'takeaways'],
  '/services/change-of-tenancy/index.html': ['business', 'change of tenancy'],
  '/services/card-machines/index.html': ['card machine', 'restaurant', 'takeaway'],
  '/services/telephone-broadband/index.html': ['business broadband', 'phone lines'],
  '/services/epos-systems/index.html': ['epos', 'takeaways', 'restaurants'],
  '/services/website-design/index.html': ['website design', 'restaurant', 'takeaway'],
  '/services/social-media-management/index.html': ['social media management', 'restaurants'],
  '/industries/restaurants/index.html': ['restaurant utilities', 'phone systems'],
  '/industries/takeaways/index.html': ['takeaway utilities', 'phone'],
  '/industries/convenience-stores/index.html': ['convenience store', 'epos'],
  '/guides/card-machine-fees/index.html': ['card machine'],
  '/guides/vat-on-business-energy/index.html': ['vat', 'business', 'energy'],
  '/guides/deemed-rates-business-energy/index.html': ['deemed', 'business'],
  '/guides/pstn-switch-off/index.html': ['pstn|landline', 'checklist'],
  '/guides/opening-a-takeaway-checklist/index.html': ['open', 'takeaway', 'checklist'],
}

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
let failures = 0
const titles = new Map<string, string>()

for (const file of files.sort()) {
  const html = readFileSync(file, 'utf8')
  const problems: string[] = []
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '')
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '')
  const h1 = decode((html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '').replace(/<[^>]+>/g, ''))
  const is404 = file.endsWith('404.html')

  for (const words of TARGETS[file.replace(OUT, '')] ?? []) {
    for (const [where, text] of Object.entries({ title, H1: h1, description: desc })) {
      if (!new RegExp(words, 'i').test(text)) problems.push(`"${words}" missing from ${where}`)
    }
  }
  // Legal pages carry a deliberate "template, to be reviewed" notice until the client's adviser signs them off.
  const awaitingLegalReview = /(policy|terms)/.test(file) && html.includes('data-placeholder="client-content"')
  if (!awaitingLegalReview && html.includes('data-placeholder="client-content"')) problems.push('placeholder content visible to visitors')
  if (h1s !== 1) problems.push(`${h1s} <h1> elements`)
  if (!title) problems.push('missing <title>')
  else if (title.length > 60) problems.push(`title ${title.length} chars`)
  if (!desc) problems.push('missing meta description')
  else if (desc.length > 155) problems.push(`description ${desc.length} chars`)
  if (!is404 && !/<link rel="canonical" href="https:\/\/www\.blueskyeint\.com[^"]*"/.test(html)) problems.push('missing canonical')
  for (const tag of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card', 'twitter:image']) {
    if (!is404 && !html.includes(`"${tag}"`)) problems.push(`missing ${tag}`)
  }
  if (!html.includes('<html lang="en-GB"')) problems.push('missing lang="en-GB"')
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      JSON.parse(m[1])
    } catch {
      problems.push('invalid JSON-LD')
    }
  }
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0])
  const noAlt = imgs.filter((i) => !/\salt="/.test(i)).length
  if (noAlt) problems.push(`${noAlt} <img> without alt`)
  if (title && titles.has(title)) problems.push(`duplicate title with ${titles.get(title)}`)
  titles.set(title, file)

  const schemaTypes = [...html.matchAll(/"@type":"(WebSite|Organization|ProfessionalService|Service|FAQPage|BreadcrumbList|ItemList|Article|WebPage)"/g)].map((m) => m[1])
  const status = problems.length ? `FAIL  ${problems.join('; ')}` : 'ok'
  if (problems.length) failures++
  console.log(`${status.padEnd(6)} ${file.replace(OUT, '')}  [${title.length}/${desc.length}] ${[...new Set(schemaTypes)].join(',')}${awaitingLegalReview ? '  (warning: awaiting legal review)' : ''}`)
}

// Every page must be linked from the body of at least one other page, not only from the header and footer.
const mains = new Map(files.map((f) => [f, readFileSync(f, 'utf8').match(/<main[\s\S]*?<\/main>/)?.[0] ?? '']))
for (const page of Object.keys(TARGETS).filter((p) => p !== '/index.html')) {
  const path = page.replace('/index.html', '')
  const linked = [...mains].some(([f, html]) => f !== OUT + page && new RegExp(`href="${path}["#?]`).test(html))
  if (!linked) {
    failures++
    console.log(`FAIL  ${path} is not linked from the content of any other page`)
  }
}

console.log(`\n${files.length} pages checked, ${failures} with problems`)
process.exit(failures ? 1 : 0)
