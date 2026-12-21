import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

import { CALIFORNIA_GUIDES } from '@/data/california-guides'
import { getCaliforniaGuideRoute } from '@/lib/routes'

export function GuideLinks() {
  return (
    <nav aria-label='California traffic school topics'>
      <ul className='divide-y divide-slate-200 border-y border-slate-200'>
        {CALIFORNIA_GUIDES.filter(guide => guide.kind === 'article').map(guide => (
          <li key={guide.slug}>
            <Link
              href={getCaliforniaGuideRoute(guide.slug)}
              className='flex items-center justify-between gap-4 py-4 font-semibold leading-relaxed text-brand-ink hover:text-teal-800 hover:underline'
            >
              {guide.title}
              <FiArrowUpRight aria-hidden className='shrink-0 text-lg text-teal-700' />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
