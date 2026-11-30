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

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
let failures = 0
const titles = new Map<string, string>()

for (const file of files.sort()) {
  const html = readFileSync(file, 'utf8')
  const problems: string[] = []
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '')
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '')
  const is404 = file.endsWith('404.html')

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

  const schemaTypes = [...html.matchAll(/"@type":"(Organization|ProfessionalService|Service|FAQPage|BreadcrumbList|ItemList)"/g)].map((m) => m[1])
  const status = problems.length ? `FAIL  ${problems.join('; ')}` : 'ok'
  if (problems.length) failures++
  console.log(`${status.padEnd(6)} ${file.replace(OUT, '')}  [${title.length}/${desc.length}] ${[...new Set(schemaTypes)].join(',')}`)
}

console.log(`\n${files.length} pages checked, ${failures} with problems`)
process.exit(failures ? 1 : 0)
