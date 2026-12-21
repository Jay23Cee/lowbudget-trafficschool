import { GetServerSideProps } from 'next'

import { getVerifiedOffer } from '@/data/affiliate-links'
import { findStateBySlug } from '@/data/states'
import { getStateGuideRoute } from '@/lib/routes'

export const getServerSideProps: GetServerSideProps = async ({ params, res }) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  res.setHeader('Cache-Control', 'private, no-store')

  const stateSlug = params?.state
  if (typeof stateSlug !== 'string' || !findStateBySlug(stateSlug)) {
    return { notFound: true }
  }

  const offer = getVerifiedOffer(stateSlug)
  const section = stateSlug === 'california' ? '#provider' : ''

  return {
    redirect: {
      destination: offer?.destinationUrl ?? getStateGuideRoute(stateSlug) + section,
      permanent: false,
    },
  }
}

export default function GoStatePage() {
  return null
}
