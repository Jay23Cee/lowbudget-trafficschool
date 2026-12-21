import { CALIFORNIA_REVIEW, getVerifiedOffer } from '@/data/affiliate-links'
import { getAllGoRoutes, getAllIndexableRoutes } from '@/lib/routes'
import { loadAllStateContent } from '@/lib/state-content'

export function assertAffiliateIntegrity(): void {
  if (CALIFORNIA_REVIEW.status === 'verified' && !getVerifiedOffer('california')) {
    throw new Error('Check California provider details, review date, course URL and campaign IDs')
  }
}

export function assertInternalLinkIntegrity(referencedLinks: string[]): void {
  const knownRoutes = new Set([...getAllIndexableRoutes(), ...getAllGoRoutes()])

  referencedLinks.forEach((link) => {
    if (!knownRoutes.has(link)) {
      throw new Error(`Broken internal link detected: "${link}"`)
    }
  })
}

export function assertSiteIntegrity(referencedLinks: string[]): void {
  loadAllStateContent()
  assertAffiliateIntegrity()
  assertInternalLinkIntegrity(referencedLinks)
}
