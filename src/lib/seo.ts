import siteMetadata from '../metadata.json'

export const SITE_URL = 'https://creativelandscapeservicescom.macaly-app.com'
export const SITE_NAME = 'Creative Landscape Services'

type RouteMeta = {
  title: string
  description: string
  openGraph?: { images?: string }
}

const metadata = siteMetadata as unknown as Record<string, RouteMeta>

function entryFor(pathname: string): RouteMeta {
  const page = metadata[pathname]
  const home = metadata['/']
  if (!page) throw new Error(`Missing metadata entry for ${pathname}`)
  return {
    title: page.title,
    description: page.description,
    openGraph: page.openGraph ?? home.openGraph,
  }
}

export function canonicalFor(pathname: string): string {
  return pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`
}

export function socialImageFor(pathname: string): string {
  return (
    entryFor(pathname).openGraph?.images ??
    metadata.default?.openGraph?.images ??
    `${SITE_URL}/og-image.jpg`
  )
}

/** Canonical link plus Open Graph and Twitter tags for one route. */
export function pageHead(pathname: string) {
  const page = entryFor(pathname)
  const image = socialImageFor(pathname)
  const url = canonicalFor(pathname)

  return {
    meta: [
      { title: page.title },
      { name: 'description', content: page.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${SITE_NAME} finished landscaping project` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: page.title },
      { name: 'twitter:description', content: page.description },
      { name: 'twitter:image', content: image },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
