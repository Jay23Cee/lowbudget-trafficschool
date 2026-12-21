import Link from 'next/link'
import { FiArrowDown, FiChevronDown, FiExternalLink } from 'react-icons/fi'

import { CaliforniaTicketHelper } from '@/components/affiliate/CaliforniaTicketHelper'
import { CountyLinks } from '@/components/california/CountyLinks'
import { GuideLinks } from '@/components/california/GuideLinks'
import { PageContainer } from '@/components/layout/PageContainer'
import { formatDateOnly } from '@/lib/date-format'
import { StateContentDocument } from '@/types/site'

export function CaliforniaGuide({ stateContent }: { stateContent: Omit<StateContentDocument, 'sourceFile'> }) {
  const { hero, intro, lastReviewed, faq } = stateContent

  return (
    <>
      <header className='bg-brand-ink text-white'>
        <PageContainer className='py-10 md:py-14'>
          <nav aria-label='Breadcrumb' className='mb-6 text-sm text-slate-200'>
            <Link href='/' className='hover:underline'>Home</Link> / California
          </nav>
          <h1 className='font-poppins text-4xl font-bold leading-tight tracking-tight md:text-5xl'>{hero}</h1>
          <p className='mt-4 max-w-2xl text-lg leading-relaxed text-slate-100'>{intro}</p>
          <div className='mt-6 flex flex-wrap items-center gap-x-6 gap-y-3'>
            <a href='#traffic-school-helper' className='primary-action'>
              Check my next step <FiArrowDown aria-hidden />
            </a>
            <a href='https://www.selfhelp.courts.ca.gov/traffic/traffic-school' className='inline-flex min-h-11 items-center gap-2 font-semibold hover:underline'>
              California Courts guide <FiExternalLink aria-hidden />
            </a>
          </div>
        </PageContainer>
      </header>
      <div className='bg-white'>
        <PageContainer className='py-10'><CountyLinks statewide /></PageContainer>
      </div>
      <PageContainer className='py-12'><CaliforniaTicketHelper /></PageContainer>
      <div id='eligibility' className='bg-white'>
        <PageContainer className='grid gap-12 py-12 lg:grid-cols-2'>
          <section id='faq'>
            <h2 className='section-heading mb-5'>Common questions</h2>
            <div className='divide-y divide-slate-200 border-y border-slate-200'>
              {faq.map(({ question, answer }) => (
                <details key={question} className='group'>
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold leading-relaxed'>
                    {question}<FiChevronDown aria-hidden className='shrink-0 group-open:rotate-180' />
                  </summary>
                  <p className='pb-5 leading-7 text-slate-700'>{answer}</p>
                </details>
              ))}
            </div>
            <p className='mt-5 text-sm leading-6 text-slate-600'>
              Reviewed <time dateTime={lastReviewed}>{formatDateOnly(lastReviewed)}</time> using{' '}
              <a className='guide-link' href='https://courts.ca.gov/cms/rules/index/four/rule4_104'>California Rule of Court 4.104</a>.
            </p>
          </section>
          <section>
            <h2 className='section-heading mb-5'>More detailed guides</h2>
            <GuideLinks />
          </section>
        </PageContainer>
      </div>
    </>
  )
}
