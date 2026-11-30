import type { MetaDescriptor } from 'react-router'
import { SITE_URL, site } from '../content/site'

export const DEFAULT_OG_IMAGE = '/og-default.jpg'

type MetaInput = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  noindex?: boolean
  type?: 'website' | 'article'
  jsonLd?: object[]
}

export const absoluteUrl = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '/' : path}`)

/**
 * Builds the full set of head tags for a page: title, description, canonical,
 * robots, Open Graph, Twitter Card and JSON-LD. Throws at build time if the
 * title or description exceed search-friendly lengths.
 */
export function buildMeta({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${site.name} logo`,
  noindex = false,
  type = 'website',
  jsonLd = [],
}: MetaInput): MetaDescriptor[] {
  if (title.length > 60) throw new Error(`Title too long (${title.length}/60): ${title}`)
  if (description.length > 155) throw new Error(`Description too long (${description.length}/155): ${description}`)

  const url = absoluteUrl(path)
  const img = absoluteUrl(image)

  return [
    { title },
    { name: 'description', content: description },
    { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
    ...(noindex ? [] : [{ tagName: 'link', rel: 'canonical', href: url } as MetaDescriptor]),
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: site.name },
    { property: 'og:locale', content: 'en_GB' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: img },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: imageAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: img },
    { name: 'twitter:image:alt', content: imageAlt },
    ...jsonLd.map((data) => ({ 'script:ld+json': data }) as MetaDescriptor),
  ]
}
