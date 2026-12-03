/**
 * Serves build/client the way Cloudflare Workers static assets does:
 * clean URLs (/about → about/index.html) and 404.html with a real 404 status.
 * Used by the smoke test and by Lighthouse CI.
 *
 * Usage: tsx scripts/serve-build.ts [--port 4173]
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = 'build/client'

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.webmanifest': 'application/manifest+json',
  '.data': 'text/x-script',
}

/** The file Cloudflare would serve for a URL path, or null if it would 404. */
export function resolveFile(urlPath: string): string | null {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  const candidates = [join(ROOT, clean), join(ROOT, clean, 'index.html'), join(ROOT, `${clean}.html`)]
  for (const c of candidates) if (existsSync(c) && statSync(c).isFile()) return c
  return null
}

export function createBuildServer() {
  return createServer((req, res) => {
    const file = resolveFile(req.url ?? '/')
    if (file) {
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
      res.end(readFileSync(file))
    } else {
      res.writeHead(404, { 'content-type': TYPES['.html'] })
      res.end(readFileSync(join(ROOT, '404.html')))
    }
  })
}

// CLI mode
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const i = process.argv.indexOf('--port')
  const port = i > -1 ? Number(process.argv[i + 1]) : 4173
  createBuildServer().listen(port, '127.0.0.1', () => console.log(`Serving ${ROOT} at http://127.0.0.1:${port}`))
}
