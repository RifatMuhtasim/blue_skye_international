/**
 * Regenerates favicons, the schema logo and the default social sharing image
 * from app/media/blue_skye_logo.png and public/favicon.svg.
 * Run after replacing the logo:  npx tsx scripts/generate-brand-assets.ts
 */
import { copyFileSync } from 'node:fs'
import sharp from 'sharp'

const LOGO = 'app/media/blue_skye_logo.png'
const NAVY = '#0b2a4a'

// Logo for Organization schema (Google recommends at least 112×112, on a plain background).
await sharp(LOGO).resize({ width: 600 }).flatten({ background: '#ffffff' }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: '#ffffff' }).png().toFile('public/logo.png')

// Favicons from the SVG mark.
await sharp('public/favicon.svg').resize(32, 32).png().toFile('public/favicon-32.png')
await sharp('public/favicon.svg').resize(180, 180).png().toFile('public/apple-touch-icon.png')
await sharp('public/favicon.svg').resize(192, 192).png().toFile('public/icon-192.png')
await sharp('public/favicon.svg').resize(512, 512).png().toFile('public/icon-512.png')

// Default Open Graph / Twitter image, 1200×630.
const logoCard = await sharp(LOGO).resize({ width: 760 }).toBuffer()
const card = await sharp({ create: { width: 900, height: 260, channels: 4, background: '#ffffff' } })
  .composite([{ input: logoCard, gravity: 'center' }])
  .png()
  .toBuffer()
const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="g" cx="85%" cy="10%" r="70%"><stop offset="0" stop-color="#00adf1" stop-opacity=".55"/><stop offset="1" stop-color="#00adf1" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="150" y="120" width="900" height="260" rx="36" fill="#fff"/>
  <text x="600" y="470" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="700" fill="#ffffff">Business utilities, payments and broadband</text>
  <text x="600" y="528" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" fill="#b3e6fb">— sorted in one place. blueskyeint.com</text>
</svg>`)
await sharp({ create: { width: 1200, height: 630, channels: 3, background: NAVY } })
  .composite([{ input: overlay }, { input: card, left: 150, top: 120 }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile('public/og-default.jpg')

// Browsers accept a PNG served as /favicon.ico.
copyFileSync('public/favicon-32.png', 'public/favicon.ico')
console.log('Brand assets generated in public/')
