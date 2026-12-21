import { FiArrowUpRight } from 'react-icons/fi'

import { getVerifiedOffer } from '@/data/affiliate-links'
import { trackEvent } from '@/lib/analytics'
import { formatDateOnly } from '@/lib/date-format'
import { getAffiliateRedirectRoute } from '@/lib/routes'

export function AffiliateButton() {
  const offer = getVerifiedOffer('california')
  if (!offer) return null

  return (
    <div className='mt-6 space-y-3 border-t border-slate-200 pt-5'>
      <h3 className='font-poppins text-xl font-semibold'>{offer.providerName}</h3>
      <p className='text-sm leading-6 text-slate-700'>
        California traffic school license {offer.licenseNumber} · {offer.businessAddress}
      </p>
      <p className='leading-relaxed'>
        Save {offer.discountPercent}% on the regular course price. Court fees are separate.
        Confirm the discount and final total before paying.
      </p>
      <a
        href={getAffiliateRedirectRoute('california')}
        rel='sponsored nofollow'
        className='primary-action'
        onClick={() => trackEvent('affiliate_cta_click', {
          button_location: 'california_checklist',
          state_slug: 'california',
          provider_id: offer.providerId,
        })}
      >
        Check the discounted course price <FiArrowUpRight aria-hidden />
      </a>
      <p className='text-sm leading-relaxed text-slate-600'>
        We may earn a commission if you enroll through this link. Offer checked {formatDateOnly(offer.lastVerified)}.
      </p>
    </div>
  )
}
