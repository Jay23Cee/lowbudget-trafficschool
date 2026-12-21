import { useRouter } from 'next/router'
import { useEffect, useRef } from 'react'

import { CALIFORNIA_GUIDES } from '@/data/california-guides'
import { getAllIndexableRoutes, getCaliforniaGuideRoute } from '@/lib/routes'

declare global {
  interface Window {
    gtag?: (command: 'event', name: string, fields: Record<string, string>) => void
  }
}

const publicPaths = new Set(getAllIndexableRoutes())
const countyPaths = new Map(
  CALIFORNIA_GUIDES.filter(guide => guide.kind === 'county')
    .map(guide => [getCaliforniaGuideRoute(guide.slug), guide.slug])
)

type SiteEvent = 'page_view' | 'county_select' | 'court_resource_click' | 'affiliate_cta_click'

// Only use known public paths. No query strings, fragments or ticket answers.
export function trackEvent(name: SiteEvent, fields: Record<string, string>) {
  const path = location.pathname
  if (!publicPaths.has(path)) return
  window.gtag?.('event', name, {
    ...fields,
    page_location: location.origin + path,
    page_path: path,
  })
}

function trackGuideLink(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest('a') : null
  if (!link) return
  if (link.origin === location.origin) {
    const county = countyPaths.get(link.pathname)
    if (county) trackEvent('county_select', { county_slug: county })
  } else if (link.protocol === 'https:' && /\.gov$/.test(link.hostname)) {
    trackEvent('court_resource_click', { resource_host: link.hostname })
  }
}

export function useSiteAnalytics() {
  const { asPath } = useRouter()
  const previousPath = useRef('')

  useEffect(() => {
    if (!window.gtag) return
    const path = location.pathname
    if (previousPath.current === path) return

    const referrer = previousPath.current
      ? location.origin + previousPath.current
      : document.referrer && new URL(document.referrer).origin

    previousPath.current = publicPaths.has(path) ? path : ''
    trackEvent('page_view', { page_referrer: referrer, page_title: document.title })
  }, [asPath])

  useEffect(() => {
    if (!window.gtag) return
    document.addEventListener('click', trackGuideLink, true)
    return () => document.removeEventListener('click', trackGuideLink, true)
  }, [])
}
