/**
 * Runs after `react-router build`:
 *  - copies the prerendered /404 page to build/client/404.html for Cloudflare's 404 handling
 *  - writes build/client/sitemap.xml from the prerendered route list
 */
import { copyFileSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { guides } from '../app/content/guides'
import { ALL_PATHS } from '../app/content/paths'
import { SITE_URL } from '../app/content/site'

const OUT = 'build/client'

if (existsSync(`${OUT}/404/index.html`)) {
  copyFileSync(`${OUT}/404/index.html`, `${OUT}/404.html`)
  rmSync(`${OUT}/404`, { recursive: true })
}

// Only guides carry a real "last checked" date. Stamping every page with the build date would teach
// Google to ignore lastmod, so other pages leave it out.
const updated = new Map(guides.map((g) => [`/guides/${g.slug}`, g.updated]))
const priority = (p: string) => (p === '/' ? '1.0' : /^\/(services|industries|contact)/.test(p) ? '0.8' : p.includes('policy') || p.includes('terms') ? '0.3' : '0.6')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_PATHS.map(
  (p) => `  <url>
    <loc>${SITE_URL}${p === '/' ? '/' : p}</loc>${updated.has(p) ? `\n    <lastmod>${updated.get(p)}</lastmod>` : ''}
    <priority>${priority(p)}</priority>
  </url>`,
).join('\n')}
</urlset>
`
writeFileSync(`${OUT}/sitemap.xml`, xml)
console.log(`postbuild: 404.html + sitemap.xml (${ALL_PATHS.length} URLs) written to ${OUT}`)
