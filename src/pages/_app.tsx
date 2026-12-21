import type { AppProps } from 'next/app'

import { SiteLayout } from '@/components/layout/SiteLayout'
import '@fontsource-variable/inter'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import '@/styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SiteLayout>
      <Component {...pageProps} />
    </SiteLayout>
  )
}
