import { useEffect } from 'react'
import { SITE } from '../lib/site'

type Props = {
  title?: string
  description?: string
  path?: string
}

export default function Seo({
  title,
  description = SITE.descriptionDefault,
  path = '/',
}: Props) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} · Rodwork`
      : SITE.titleDefault
    document.title = fullTitle

    const ensureMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        if (selector.includes('property=')) {
          el.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] ?? '')
        } else {
          el.setAttribute('name', selector.match(/name="([^"]+)"/)?.[1] ?? '')
        }
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }

    ensureMeta('meta[name="description"]', 'content', description)
    ensureMeta('meta[property="og:title"]', 'content', fullTitle)
    ensureMeta('meta[property="og:description"]', 'content', description)
    ensureMeta('meta[property="og:type"]', 'content', 'website')
    ensureMeta(
      'meta[property="og:url"]',
      'content',
      `${SITE.origin}${path}`,
    )
    ensureMeta(
      'meta[property="og:image"]',
      'content',
      `${SITE.origin}/screens/splash-screen.png`,
    )
    ensureMeta('meta[name="twitter:card"]', 'content', 'summary_large_image')
  }, [title, description, path])

  return null
}
