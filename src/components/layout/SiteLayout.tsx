import { ReactNode } from 'react'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { useSiteAnalytics } from '@/lib/analytics'

export function SiteLayout({ children }: { children: ReactNode }) {
  useSiteAnalytics()

  return (
    <>
      <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:p-3'>
        Skip to content
      </a>
      <SiteHeader />
      <main id='main'>{children}</main>
      <SiteFooter />
    </>
  )
}
