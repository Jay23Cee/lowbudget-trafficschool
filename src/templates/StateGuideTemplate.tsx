import Image from 'next/image'
import Link from 'next/link'
import { FaArrowRight, FaChevronRight } from 'react-icons/fa'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { PageContainer } from '@/components/layout/PageContainer'
import { StateLinkGrid } from '@/components/state/StateLinkGrid'
import { formatDateOnly } from '@/lib/date-format'
import { StateContentDocument } from '@/types/site'

interface StateGuideTemplateProps {
  stateContent: Omit<StateContentDocument, 'sourceFile'>
  relatedStateSlugs: string[]
}

export function StateGuideTemplate({
  stateContent,
  relatedStateSlugs,
}: StateGuideTemplateProps) {
  const { stateName, hero, intro, eligibility, lastReviewed, body, faq } = stateContent

  return (
    <>
      <header className='relative isolate overflow-hidden bg-slate-950 text-white'>
        <Image
          src='/assets/state-guide-hero.jpg'
          alt=''
          fill
          priority
          sizes='100vw'
          className='-z-20 object-cover'
        />
        <div className='absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/65' />
        <PageContainer className='py-9 md:py-14'>
          <nav aria-label='Breadcrumb' className='flex flex-wrap items-center gap-3 text-sm'>
            <Link href='/' className='text-slate-200 hover:underline'>Home</Link>
            <FaChevronRight aria-hidden='true' className='text-xs text-slate-400' />
            <Link href='/#state-guides' className='text-slate-200 hover:underline'>State guides</Link>
            <FaChevronRight aria-hidden='true' className='text-xs text-slate-400' />
            <span aria-current='page' className='font-semibold text-brand-primary'>{stateName}</span>
          </nav>
          <h1 className='mt-7 max-w-3xl font-poppins text-3xl font-semibold leading-tight md:text-5xl md:leading-tight'>
            {hero}
          </h1>
          <p className='mt-4 max-w-2xl leading-relaxed text-slate-100 md:text-lg'>{intro}</p>
          <p className='mt-5 text-sm text-slate-300'>
            Reviewed <time dateTime={lastReviewed}>{formatDateOnly(lastReviewed)}</time>
          </p>
        </PageContainer>
      </header>

      <section id='state-checklist' className='border-b border-brand-border bg-white'>
        <PageContainer className='grid items-start gap-10 py-10 md:py-14 lg:grid-cols-[1.65fr,1fr] lg:gap-16'>
          <article className='min-w-0 leading-7 text-slate-700'>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children }) => (
                  <h2 className='mt-9 font-poppins text-2xl font-semibold leading-tight text-brand-ink first:mt-0 md:text-3xl'>
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className='mt-6 font-poppins text-xl font-semibold text-brand-ink'>
                    {children}
                  </h3>
                ),
                p: ({ children }) => <p className='mt-4 first:mt-0'>{children}</p>,
                ul: ({ children }) => (
                  <ul className='mt-4 list-disc space-y-2 pl-5 marker:text-teal-700'>{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className='mt-4 list-decimal space-y-3 pl-5 marker:font-semibold marker:text-teal-800'>
                    {children}
                  </ol>
                ),
                a: ({ href = '', children }) => {
                  const className = 'font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950'

                  if (href.startsWith('/')) {
                    return <Link href={href} className={className}>{children}</Link>
                  }

                  return <a href={href} className={className}>{children}</a>
                },
              }}
            >
              {body}
            </ReactMarkdown>
          </article>

          <aside className='min-w-0 space-y-8'>
            <div className='rounded-xl border-l-4 border-brand-primary bg-brand-surface p-5 md:p-6'>
              <h2 className='font-poppins text-xl font-semibold text-brand-ink'>Before you enroll</h2>
              <p className='mt-2 leading-relaxed text-slate-700'>{eligibility}</p>
            </div>
            <div>
              <h2 className='font-poppins text-xl font-semibold text-brand-ink'>
                Frequently asked questions
              </h2>
              <div className='mt-4 divide-y divide-brand-border border-y border-brand-border'>
                {faq.map(({ question, answer }) => (
                  <details key={question} className='group'>
                    <summary className='flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-brand-ink'>
                      {question}
                      <FaChevronRight
                        aria-hidden='true'
                        className='shrink-0 text-xs text-teal-800 group-open:rotate-90'
                      />
                    </summary>
                    <p className='pb-5 leading-relaxed text-slate-700'>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </aside>
        </PageContainer>
      </section>

      <section className='bg-brand-surface py-10 md:py-12'>
        <PageContainer>
          <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
            <h2 className='font-poppins text-2xl font-semibold text-brand-ink'>Other state guides</h2>
            <Link
              href='/#state-guides'
              className='inline-flex min-h-11 items-center gap-2 font-semibold text-teal-800 hover:underline'
            >
              View all states
              <FaArrowRight aria-hidden='true' />
            </Link>
          </div>
          <StateLinkGrid onlySlugs={relatedStateSlugs} />
        </PageContainer>
      </section>
    </>
  )
}
