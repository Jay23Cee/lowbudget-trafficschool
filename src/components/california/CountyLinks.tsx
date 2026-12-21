import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'

import { CALIFORNIA_GUIDES } from '@/data/california-guides'
import { CALIFORNIA_ROUTE, getCaliforniaGuideRoute } from '@/lib/routes'

const illustrations = {
  'los-angeles-county': {
    detail: 'Fees, deadlines and proof',
    art: (
      <>
        <path d='M4 49h56M9 49V29h10v20m0-24V15h12v34M22 15v-4h6v4m-3-4V6m6 21h11v22m1-17h11v17' />
        <path d='M23 21h4m-4 6h4m-4 6h4m-4 6h4M35 33h3m-3 6h3m9-1h3m-3 5h3M13 34h2m-2 5h2M11 54h16m6 0h12' />
      </>
    ),
  },
  'orange-county': {
    detail: 'OC Pay and extensions',
    art: (
      <>
        <path d='M32 23c-3-7-8-12-15-14m13 10c4-12 16-12 24-9-4 9-14 13-24 9Z' />
        <path d='M32 23c-17-6-28 9-19 24 8 13 31 12 38-3 6-14-5-26-19-21Z' fill='#ffcf28' />
        <path d='M18 36q1-6 7-7m14 15h.2m4-4h.2m-9 8h.2' />
      </>
    ),
  },
  'san-diego-county': {
    detail: 'Court codes and timing',
    art: (
      <>
        <path d='M9 43c14 1 24-5 37-2m-24 0c1-8-1-16-5-22m11 22c0-9-4-18-11-22m0 0c-4-7-9-4-13 0q8-2 13 0c-8 1-9 6-9 11q3-6 9-11c0-7 6-11 13-12q-8 5-13 12c7-5 15-3 19 3q-10-5-19-3Z' />
        <path d='M32 35h25m-22-5a7 7 0 0 1 14 0M5 49q6 4 12 0 6 4 12 0 6 4 12 0 6 4 12 0m-38 7h16m5 0h7' />
      </>
    ),
  },
}

export function CountyLinks({ statewide = false }: { statewide?: boolean }) {
  const [city, setCity] = useState('')
  const query = city.trim().toLowerCase()
  const cities = CALIFORNIA_GUIDES.flatMap(guide => guide.kind === 'city' ? [guide] : [])
    .filter(guide => (guide.shortTitle + ' ' + guide.nearby).toLowerCase().includes(query))
  return (
    <section id='counties' aria-labelledby='county-heading'>
      <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
        <h2 id='county-heading' className='section-heading'>Which county is on your ticket?</h2>
        {statewide ? (
          <a className='guide-link text-sm' href='https://courts.ca.gov/find-your-court'>
            Find another court <FiArrowRight aria-hidden />
          </a>
        ) : (
          <Link className='guide-link text-sm' href={CALIFORNIA_ROUTE}>
            Other California counties <FiArrowRight aria-hidden />
          </Link>
        )}
      </div>
      <ul className='grid gap-3 md:grid-cols-3 md:gap-4'>
        {CALIFORNIA_GUIDES.map(guide => {
          if (guide.kind !== 'county') return null
          const { art, detail } = illustrations[guide.slug]
          return (
            <li key={guide.slug}>
              <Link
                href={getCaliforniaGuideRoute(guide.slug)}
                className='group flex h-full items-center gap-3 rounded-xl border border-brand-border bg-white p-4 shadow-[0_3px_9px_rgba(15,32,54,0.04)] transition hover:border-teal-600 hover:shadow-md md:flex-wrap lg:flex-nowrap xl:p-5'
              >
                <svg viewBox='0 0 64 64' className='h-14 w-14 shrink-0 text-brand-ink' stroke='currentColor' strokeWidth='2.4' fill='none' strokeLinecap='round' strokeLinejoin='round' aria-hidden>
                  <circle cx='35' cy='32' r='26' fill='#fff4bd' stroke='none' />
                  {guide.slug !== 'orange-county' && <circle cx='42' cy='23' r='11' fill='#ffd128' stroke='none' />}
                  {art}
                </svg>
                <div className='md:order-last md:w-full lg:order-none lg:w-auto'>
                  <h3 className='font-poppins text-[17px] font-semibold leading-tight tracking-tight'>{guide.shortTitle}</h3>
                  <p className='mt-1.5 text-sm text-slate-600'>{detail}</p>
                </div>
                <FiArrowRight className='ml-auto shrink-0 text-xl text-brand-accent transition-transform motion-safe:group-hover:translate-x-1' aria-hidden />
              </Link>
            </li>
          )
        })}
      </ul>
      <nav aria-label='Southern California city guides' className='mt-7 border-t border-brand-border pt-5'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h3 className='font-poppins text-lg font-semibold'>South Bay, Long Beach &amp; nearby cities</h3>
          <input type='search' aria-label='Filter guides by city' placeholder='Search by city' value={city}
            onChange={event => setCity(event.target.value)} maxLength={60}
            className='min-h-11 w-full rounded-lg border border-slate-300 px-4 sm:w-64' />
        </div>
        <p className='mt-2 text-sm text-slate-600'>Use the court on your notice to confirm which guide applies.</p>
        <div role='status'>
          {cities.length === 0 && <p className='mt-3'>No local match yet. <Link className='guide-link' href={CALIFORNIA_ROUTE}>Use the California guide</Link></p>}
        </div>
        <ul className='mt-2 grid gap-3 md:grid-cols-3 md:gap-4'>
          {cities.map(guide => (
            <li key={guide.slug}>
              <Link className='group block py-2' href={getCaliforniaGuideRoute(guide.slug)}>
                <span className='flex items-center gap-2 font-semibold text-teal-800 group-hover:underline'>
                  {guide.shortTitle} <FiArrowRight aria-hidden />
                </span>
                <span className='mt-1 block text-sm leading-6 text-slate-600'>
                  {guide.nearby}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
