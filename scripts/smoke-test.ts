/**
 * Smoke test for the built site (run after `npm run build`).
 *
 * Serves build/client the way Cloudflare does (clean URLs, 404.html with a 404 status),
 * opens every page in headless Chrome and fails if any page:
 *  - returns the wrong HTTP status,
 *  - logs a console error or throws (including React hydration errors),
 *  - fails to load one of its own assets,
 *  - links to an internal URL that doesn't exist.
 *
 * Usage: npm run test:smoke        (set CHROME_PATH if Chrome isn't found automatically)
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { ALL_PATHS } from '../app/content/paths'
import { createBuildServer, resolveFile } from './serve-build'

const ROOT = 'build/client'
const server = createBuildServer()
const NOT_FOUND_PATH = '/this-page-does-not-exist'
const SETTLE_MS = 1500

if (!existsSync(join(ROOT, 'index.html'))) {
  console.error(`No build found in ${ROOT}. Run "npm run build" first.`)
  process.exit(1)
}

// ---------------------------------------------------------------------------
// Minimal Chrome DevTools Protocol client (uses Node's built-in WebSocket)

function findChrome(): string {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean) as string[]
  const found = candidates.find((c) => existsSync(c))
  if (!found) throw new Error('Chrome not found. Set CHROME_PATH to your Chrome/Chromium binary.')
  return found
}

type CdpEvent = { method: string; params: any; sessionId?: string }

async function launchChrome() {
  const profile = mkdtempSync(join(tmpdir(), 'smoke-chrome-'))
  const chrome = spawn(
    findChrome(),
    ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )
  const wsUrl = await new Promise<string>((resolve, reject) => {
    let buf = ''
    const timer = setTimeout(() => reject(new Error('Chrome did not start in time')), 20000)
    chrome.stderr.on('data', (d) => {
      buf += d.toString()
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/)
      if (m) {
        clearTimeout(timer)
        resolve(m[1])
      }
    })
    chrome.on('exit', (code) => reject(new Error(`Chrome exited early (code ${code})`)))
  })

  const ws = new WebSocket(wsUrl)
  await new Promise((r, j) => {
    ws.onopen = r
    ws.onerror = j
  })
  let nextId = 1
  const pending = new Map<number, { resolve: (v: any) => void; reject: (e: Error) => void }>()
  const listeners = new Set<(e: CdpEvent) => void>()
  ws.onmessage = (msg) => {
    const data = JSON.parse(String(msg.data))
    if (data.id && pending.has(data.id)) {
      const p = pending.get(data.id)!
      pending.delete(data.id)
      if (data.error) p.reject(new Error(data.error.message))
      else p.resolve(data.result)
    } else if (data.method) listeners.forEach((l) => l(data))
  }
  const send = (method: string, params: object = {}, sessionId?: string) =>
    new Promise<any>((resolve, reject) => {
      const id = nextId++
      pending.set(id, { resolve, reject })
      ws.send(JSON.stringify({ id, method, params, sessionId }))
    })
  const close = async () => {
    ws.close()
    const exited = new Promise((r) => chrome.once('exit', r))
    chrome.kill()
    await Promise.race([exited, new Promise((r) => setTimeout(r, 5000))])
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
    } catch {
      /* temp profile cleanup is best-effort */
    }
  }
  return { send, listeners, close }
}

// ---------------------------------------------------------------------------

type PageResult = { path: string; status?: number; errors: string[]; links: string[] }

async function main() {
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r))
  const address = server.address()
  const origin = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}`
  const browser = await launchChrome()
  const results: PageResult[] = []

  try {
    const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true })
    const s = (method: string, params: object = {}) => browser.send(method, params, sessionId)
    await Promise.all([s('Page.enable'), s('Runtime.enable'), s('Log.enable'), s('Network.enable')])

    let current: PageResult | null = null
    browser.listeners.add((e) => {
      if (!current || e.sessionId !== sessionId) return
      const sameOrigin = (url?: string) => !!url && url.startsWith(origin)
      if (e.method === 'Runtime.exceptionThrown') {
        current.errors.push(`Uncaught: ${e.params.exceptionDetails?.exception?.description ?? e.params.exceptionDetails?.text}`)
      } else if (e.method === 'Runtime.consoleAPICalled' && (e.params.type === 'error' || e.params.type === 'assert')) {
        current.errors.push(`console.${e.params.type}: ${e.params.args.map((a: any) => a.value ?? a.description).join(' ')}`)
      } else if (e.method === 'Log.entryAdded' && e.params.entry.level === 'error') {
        const { url, text } = e.params.entry
        // The 404 page's own document is meant to 404; third-party image hiccups aren't site bugs.
        const expected404 = current.path === NOT_FOUND_PATH && url?.endsWith(NOT_FOUND_PATH)
        if (!expected404 && (sameOrigin(url) || !url)) current.errors.push(`${text}${url ? ` (${url})` : ''}`)
      } else if (e.method === 'Network.responseReceived' && e.params.type === 'Document') {
        current.status = e.params.response.status
      }
    })

    for (const path of [...ALL_PATHS, NOT_FOUND_PATH]) {
      current = { path, errors: [], links: [] }
      results.push(current)
      const loaded = new Promise<void>((resolve) => {
        const onLoad = (e: CdpEvent) => {
          if (e.method === 'Page.loadEventFired' && e.sessionId === sessionId) {
            browser.listeners.delete(onLoad)
            resolve()
          }
        }
        browser.listeners.add(onLoad)
      })
      await s('Page.navigate', { url: origin + path })
      await Promise.race([loaded, new Promise((r) => setTimeout(r, 15000))])
      await new Promise((r) => setTimeout(r, SETTLE_MS)) // let React hydrate
      const { result } = await s('Runtime.evaluate', {
        expression: `JSON.stringify([...new Set([...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href').split('#')[0].split('?')[0]).filter(Boolean))])`,
        returnByValue: true,
      })
      current.links = JSON.parse(result.value)
    }
  } finally {
    await browser.close()
  }

  // Internal link check: every same-site link must resolve to a file in the build.
  const allLinks = new Set(results.flatMap((r) => r.links))
  const brokenLinks = [...allLinks].filter((href) => !resolveFile(href))

  let failures = 0
  for (const r of results) {
    const expected = r.path === NOT_FOUND_PATH ? 404 : 200
    const problems = [...r.errors]
    if (r.status !== expected) problems.unshift(`HTTP ${r.status ?? 'no response'} (expected ${expected})`)
    if (problems.length) failures++
    console.log(`${problems.length ? 'FAIL' : 'ok  '}  ${r.path}`)
    for (const p of problems) console.log(`        - ${p}`)
  }
  if (brokenLinks.length) {
    failures++
    console.log(`FAIL  broken internal links:\n${brokenLinks.map((l) => `        - ${l}`).join('\n')}`)
  }
  console.log(`\n${results.length} pages, ${allLinks.size} internal links checked — ${failures ? `${failures} problem(s)` : 'all good'}`)
  server.close()
  process.exit(failures ? 1 : 0)
}

main().catch((err) => {
  console.error(err)
  server.close()
  process.exit(1)
})
