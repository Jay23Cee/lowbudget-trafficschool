import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiChevronDown, FiMapPin } from 'react-icons/fi'

import { CountyLinks } from '@/components/california/CountyLinks'
import { GuideLinks } from '@/components/california/GuideLinks'
import { PageContainer } from '@/components/layout/PageContainer'
import { CALIFORNIA_GUIDES } from '@/data/california-guides'
import { US_STATES } from '@/data/states'
import { CALIFORNIA_ROUTE, getCaliforniaGuideRoute, getStateGuideRoute } from '@/lib/routes'
import { buildSeoMeta, SeoHead } from '@/lib/seo'
import { getAbsoluteUrl, SITE_NAME } from '@/lib/site-config'

const meta = buildSeoMeta(
  '/',
  'California Traffic School by County | Low Budget Traffic School',
  'Got a California traffic ticket? Find your county’s court instructions, check deadlines and compare court fees with online traffic school costs before you pay.'
)

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: meta.canonical,
    description: meta.description,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: meta.canonical,
    logo: getAbsoluteUrl('/assets/lowbudget-traffic-school-logo-header.png'),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'California county traffic school guides',
    itemListElement: CALIFORNIA_GUIDES.filter(guide => guide.kind === 'county').map((guide, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: guide.title,
      url: getAbsoluteUrl(getCaliforniaGuideRoute(guide.slug)),
    })),
  },
]

export default function HomePage() {
  return (
    <>
      <SeoHead meta={meta} structuredData={structuredData} />

      <section className='relative isolate overflow-hidden bg-brand-ink text-white'>
        <Image
          src='/assets/state-guide-hero.jpg'
          alt=''
          fill
          priority
          sizes='100vw'
          quality={85}
          className='-z-20 object-cover object-[70%_center] md:object-center'
        />
        <div className='coast-shade absolute inset-0 -z-10' />
        <PageContainer className='pb-10 pt-24 md:py-16 lg:py-[76px]'>
          <p className='flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-primary'>
            <FiMapPin aria-hidden className='text-base' /> California traffic school
          </p>
          <h1 className='mt-4 font-poppins text-[clamp(2rem,8.7vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.045em] md:text-[clamp(3rem,5.1vw,4.25rem)]'>
            Got a traffic ticket<br />in <span className='text-brand-primary'>California?</span>
          </h1>
          <p className='mt-5 max-w-[30rem] text-base leading-relaxed text-slate-100 md:text-lg'>
            Check your court’s requirements, find your deadline and see what online traffic school will cost before you pay.
          </p>
          <div className='mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7'>
            <a href='#counties' className='primary-action min-h-[52px] w-full sm:w-auto'>
              Find my county guide <FiChevronDown className='text-lg' aria-hidden />
            </a>
            <Link href={CALIFORNIA_ROUTE} className='inline-flex min-h-10 w-full items-center justify-center gap-2 text-[15px] font-semibold underline-offset-4 hover:underline sm:w-auto'>
              California guide <FiArrowRight aria-hidden className='text-lg' />
            </Link>
          </div>
        </PageContainer>
      </section>

      <div className='bg-white'>
        <PageContainer className='py-10 md:py-12'>
          <CountyLinks />
          <p className='mt-5 text-sm leading-6 text-slate-600'>
            Use the county handling your ticket, even if you live elsewhere.{' '}
            <a href='#state-guides' className='guide-link'>Ticket outside California?</a>
          </p>
        </PageContainer>
      </div>

      <section className='border-y border-brand-border bg-brand-surface'>
        <PageContainer className='grid items-center gap-8 py-12 md:grid-cols-[.95fr_1fr] md:gap-12 md:py-16'>
          <Image
            src='/assets/home-state-search.jpg'
            width={760}
            height={560}
            sizes='(max-width: 767px) 100vw, 520px'
            alt=''
            className='aspect-[1.45] w-full rounded-2xl object-cover md:aspect-[1.25]'
          />
          <div>
            <p className='eyebrow'>Before you enroll</p>
            <h2 className='section-heading mt-3'>What will you actually pay?</h2>
            <p className='mt-4 leading-7 text-slate-700'>
              A school’s advertised price covers only part of the bill. Start with the amount on
              your court notice. Check whether it already includes the court’s traffic school fee,
              then add tuition and any required extras.
            </p>
            <Link href={getCaliforniaGuideRoute('cost')} className='guide-link mt-5'>
              See a sample cost breakdown <FiArrowRight aria-hidden />
            </Link>
          </div>
        </PageContainer>
      </section>

      <section className='bg-white'>
        <PageContainer className='grid gap-8 py-12 md:grid-cols-[.8fr_1.2fr] md:gap-16 md:py-16'>
          <div>
            <p className='eyebrow'>California driver guides</p>
            <h2 className='section-heading mt-3'>From ticket to completion</h2>
            <p className='mt-4 max-w-md leading-7 text-slate-600'>
              Start with your court notice. Our free checklist helps you decide what to confirm next.
            </p>
            <Link href={CALIFORNIA_ROUTE + '#traffic-school-helper'} className='primary-action mt-6'>
              Check my next step <FiArrowRight aria-hidden />
            </Link>
          </div>
          <GuideLinks />
        </PageContainer>
      </section>

      <PageContainer className='py-10'>
        <section id='state-guides' aria-label='All state guides'>
          <div id='state-selector'>
            <h2 className='font-poppins text-xl font-semibold'>Traffic school guides by state</h2>
            <ul className='mt-5 grid grid-cols-2 gap-x-4 text-sm sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
              {US_STATES.map(state => (
                <li key={state.slug}>
                  <Link href={getStateGuideRoute(state.slug)} prefetch={false} className='guide-link min-h-11'>
                    {state.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </PageContainer>
    </>
  )
}
