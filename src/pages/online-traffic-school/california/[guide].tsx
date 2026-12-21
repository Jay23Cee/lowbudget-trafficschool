import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next'
import Link from 'next/link'
import { FaArrowRight, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa'

import { PageContainer } from '@/components/layout/PageContainer'
import { CALIFORNIA_GUIDES, CALIFORNIA_GUIDE_CONTENT } from '@/data/california-guides'
import { formatDateOnly } from '@/lib/date-format'
import { CALIFORNIA_ROUTE, getCaliforniaGuideRoute } from '@/lib/routes'
import { buildBreadcrumbJsonLd, buildSeoMeta, SeoHead } from '@/lib/seo'

type Guide = (typeof CALIFORNIA_GUIDES)[number]
type GuideContent = (typeof CALIFORNIA_GUIDE_CONTENT)[Guide['slug']]

export const getStaticPaths: GetStaticPaths = () => ({
  paths: CALIFORNIA_GUIDES.map(({ slug }) => ({ params: { guide: slug } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<{
  guide: Guide
  content: GuideContent
  relatedGuides: Guide[]
}> = ({ params }) => {
  const guide = CALIFORNIA_GUIDES.find(({ slug }) => slug === params?.guide)

  if (!guide) return { notFound: true }

  const content = CALIFORNIA_GUIDE_CONTENT[guide.slug]
  const relatedGuides = CALIFORNIA_GUIDES.filter(({ slug }) => content.related.includes(slug))
  return { props: { guide, content, relatedGuides } }
}

export default function CaliforniaGuidePage({
  guide,
  content,
  relatedGuides,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const pathname = getCaliforniaGuideRoute(guide.slug)
  const meta = buildSeoMeta(pathname, guide.title, guide.description)
  const breadcrumbs = [
    { name: 'Home', pathname: '/' },
    { name: 'California', pathname: CALIFORNIA_ROUTE },
    { name: guide.shortTitle, pathname },
  ]
  const { primaryLink } = content

  return (
    <>
      <SeoHead meta={meta} structuredData={[buildBreadcrumbJsonLd(breadcrumbs)]} />
      <article className='bg-white text-slate-900'>
        <header className='bg-brand-ink text-white'>
          <PageContainer className='pb-10 pt-6 md:pb-14'>
            <nav aria-label='Breadcrumb'>
              <ol className='flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-300'>
                {breadcrumbs.map(({ name, pathname: href }) => (
                  <li key={href} className='flex items-center gap-2'>
                    {href !== '/' && <FaChevronRight className='text-[9px]' aria-hidden='true' />}
                    {href === pathname ? (
                      <span aria-current='page'>{name}</span>
                    ) : (
                      <Link className='underline-offset-4 hover:underline' href={href}>{name}</Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <div className='mt-8 max-w-4xl md:mt-10'>
              <p className='text-xs font-bold uppercase tracking-[0.16em] text-brand-primary'>
                {guide.kind === 'county' ? 'County guide' : 'California traffic school'}
              </p>
              <h1 className='mt-3 text-balance font-poppins text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl md:leading-[1.12]'>
                {guide.title}
              </h1>
              <p className='mt-5 max-w-3xl text-base leading-7 text-slate-100 md:text-lg md:leading-8'>
                {content.answer}
              </p>
              <div className='mt-6 flex flex-wrap items-center gap-x-6 gap-y-4'>
                <a
                  href={primaryLink.href}
                  className='inline-flex min-h-12 items-center gap-3 rounded-lg bg-brand-primary px-5 py-3 font-bold text-slate-950 hover:bg-brand-primary-hover'
                >
                  {primaryLink.label}
                  <FaExternalLinkAlt aria-hidden='true' className='shrink-0 text-xs' />
                </a>
                <p className='text-sm text-slate-300'>
                  Reviewed <time dateTime={guide.lastReviewed}>{formatDateOnly(guide.lastReviewed)}</time>
                </p>
              </div>
            </div>
          </PageContainer>
        </header>

        <PageContainer className='grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-20 lg:py-14'>
          <div className='min-w-0 divide-y divide-slate-200'>
            {content.sections.map(({ heading, text, points, table, sources }) => (
              <section key={heading} className='py-8 first:pt-0 last:pb-0'>
                <h2 className='text-balance font-poppins text-2xl font-semibold leading-tight'>
                  {heading}
                </h2>
                <p className='mt-3 leading-7 text-slate-700'>{text}</p>
                {points && (
                  <ul className='mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-700 marker:text-teal-700'>
                    {points.map((point) => (
                      <li key={point} className='pl-1'>{point}</li>
                    ))}
                  </ul>
                )}
                {table && (
                  <table className='mt-5 w-full text-left text-sm leading-6 md:text-base'>
                    <caption className='sr-only'>{heading}</caption>
                    <thead className='bg-teal-50 text-teal-950'>
                      <tr>
                        {table.headings.map((label) => (
                          <th scope='col' key={label} className='px-3 py-3'>{label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map(([label, value]) => (
                        <tr key={label} className='border-b border-slate-200 align-top'>
                          <th scope='row' className='px-3 py-3 font-semibold'>{label}</th>
                          <td className='px-3 py-3 tabular-nums text-slate-700'>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {sources && (
                  <ul className='mt-3 flex flex-wrap gap-x-5 text-sm font-semibold text-teal-800'>
                    {sources.map(({ href, label }) => (
                      <li key={href}>
                        <a
                          href={href}
                          className='inline-flex min-h-11 items-center gap-2 underline decoration-teal-700/40 underline-offset-4 hover:decoration-current'
                        >
                          {label}
                          <FaExternalLinkAlt aria-hidden='true' className='shrink-0 text-xs' />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className='space-y-8'>
            <div className='rounded-xl border border-slate-200 bg-slate-50 p-5'>
              <h2 className='font-poppins text-lg font-semibold'>Before you enroll</h2>
              <p className='mt-2 text-sm leading-6 text-slate-700'>
                Follow the latest instructions from your court. Only the court can confirm your
                eligibility and deadline.
              </p>
              <Link
                href={`${CALIFORNIA_ROUTE}#traffic-school-helper`}
                className='mt-4 flex min-h-12 items-center justify-between gap-2 rounded-lg bg-brand-primary px-4 py-3 text-sm font-bold text-slate-950 hover:bg-brand-primary-hover'
              >
                Check my next step
                <FaArrowRight aria-hidden='true' />
              </Link>
              <Link
                href={`${CALIFORNIA_ROUTE}#provider`}
                className='mt-1 flex min-h-11 items-center justify-center text-sm font-semibold text-teal-800 underline-offset-4 hover:underline'
              >
                Review California course options
              </Link>
            </div>
            <nav aria-label='Related guides'>
              <h2 className='font-poppins text-lg font-semibold'>More California guides</h2>
              <ul className='mt-2 divide-y divide-slate-200'>
                {relatedGuides.map(({ slug, shortTitle }) => (
                  <li key={slug}>
                    <Link
                      href={getCaliforniaGuideRoute(slug)}
                      className='flex min-h-12 items-center justify-between gap-3 py-3 font-semibold text-teal-800 hover:underline'
                    >
                      {shortTitle}
                      <FaArrowRight aria-hidden='true' className='shrink-0 text-sm' />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </PageContainer>
      </article>
    </>
  )
}
