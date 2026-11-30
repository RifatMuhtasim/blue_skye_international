/**
 * Runs after `react-router build`:
 *  - copies the prerendered /404 page to build/client/404.html for Cloudflare's 404 handling
 *  - writes build/client/sitemap.xml from the prerendered route list
 */
import { copyFileSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { ALL_PATHS } from '../app/content/paths'
import { SITE_URL } from '../app/content/site'

const OUT = 'build/client'

if (existsSync(`${OUT}/404/index.html`)) {
  copyFileSync(`${OUT}/404/index.html`, `${OUT}/404.html`)
  rmSync(`${OUT}/404`, { recursive: true })
}

const today = new Date().toISOString().slice(0, 10)
const priority = (p: string) => (p === '/' ? '1.0' : p.startsWith('/services') || p.startsWith('/contact') ? '0.8' : p.includes('policy') || p.includes('terms') ? '0.3' : '0.6')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_PATHS.map(
  (p) => `  <url>
    <loc>${SITE_URL}${p === '/' ? '/' : p}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(p)}</priority>
  </url>`,
).join('\n')}
</urlset>
`
writeFileSync(`${OUT}/sitemap.xml`, xml)
console.log(`postbuild: 404.html + sitemap.xml (${ALL_PATHS.length} URLs) written to ${OUT}`)
