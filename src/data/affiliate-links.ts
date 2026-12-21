const CALIFORNIA_CAMPAIGN = {
  providerId: 'traffic-school-101',
  discountPercent: 20,
} as const

// Generated in Traffic101's Dynamic Link panel. Pin the entire string so that
// neither the tracking endpoint nor the nested course URL is visitor-controlled.
export const CALIFORNIA_REFERRAL_URL =
  'https://www.trafficschool101affiliate.com/affiliates/scripts/click.php' +
  '?a_aid=6466716d66623&a_bid=57269267' +
  '&desturl=https%3A%2F%2Fwww.trafficschool101.com%2Fcalifornia-traffic-school%2Finternet-traffic-school-t101.php'

interface OfferReview {
  status: 'verified'
  providerName: string
  licenseNumber: string
  businessAddress: string
  lastVerified: string
  destinationUrl: string
}

type CaliforniaReview = { status: 'pending' } | OfferReview

export interface VerifiedOffer extends OfferReview {
  providerId: string
  discountPercent: number
}

// Use Traffic101's California Dynamic link for the 20% customer discount.
// Only mark verified after confirming the discounted price at checkout, partner
// attribution, and the school name, license and office address in DMV records.
// Record the review date as YYYY-MM-DD. Revert to pending to disable the offer.
export const CALIFORNIA_REVIEW: CaliforniaReview = { status: 'pending' }

function isValidReviewDate(value: string): boolean {
  const date = new Date(value)
  return date.getTime() <= Date.now() && date.toISOString().slice(0, 10) === value
}

// Public pages and server redirects must use the same review decision.
export function getVerifiedOffer(
  stateSlug: string,
  review: CaliforniaReview = CALIFORNIA_REVIEW
): VerifiedOffer | undefined {
  if (
    stateSlug !== 'california' ||
    review.status !== 'verified' ||
    !review.providerName.trim() ||
    !review.licenseNumber.trim() ||
    !review.businessAddress.trim() ||
    !isValidReviewDate(review.lastVerified) ||
    review.destinationUrl !== CALIFORNIA_REFERRAL_URL
  ) {
    return undefined
  }

  return {
    ...review,
    providerId: CALIFORNIA_CAMPAIGN.providerId,
    discountPercent: CALIFORNIA_CAMPAIGN.discountPercent,
  }
}
