import type { Config } from '@react-router/dev/config'
import { ALL_PATHS } from './app/content/paths'

export default {
  // Static site: every page is prerendered to its own HTML file at build time
  // so search engines get full content, meta tags and structured data without JS.
  ssr: false,
  prerender: [...ALL_PATHS, '/404'],
} satisfies Config
