import { PageContainer } from '@/components/layout/PageContainer'
import { buildSeoMeta, SeoHead } from '@/lib/seo'

export default function AboutPage() {
  const meta = buildSeoMeta(
    '/about',
    'About Low Budget Traffic School | Independent Driver Guides',
    'Learn how we use court and DMV sources to explain California traffic school, publish state guides and disclose referral relationships.'
  )

  return (
    <>
      <SeoHead meta={meta} />
      <section className='border-b border-brand-border bg-white py-16'>
        <PageContainer className='max-w-4xl space-y-6'>
          <p className='font-poppins text-sm font-semibold text-brand-accent'>
            About This Site
          </p>
          <h1 className='font-poppins text-4xl font-semibold leading-tight text-brand-ink md:text-5xl'>
            About Low Budget Traffic School
          </h1>
          <p className='text-lg leading-relaxed text-slate-700'>
            We help drivers understand what to check with their court and what they may owe
            before choosing a traffic school. Our guides are free to read.
          </p>
        </PageContainer>
      </section>

      <section className='py-14'>
        <PageContainer className='max-w-4xl space-y-8'>
          <div className='space-y-3'>
            <h2 className='font-poppins text-3xl font-semibold text-brand-ink'>How we research our guides</h2>
            <p className='leading-relaxed text-slate-700'>
              We check California court instructions and DMV resources, link to official sources
              and show when we last reviewed each guide. Your court notice has the dates and
              payment instructions for your own ticket.
            </p>
          </div>

          <div className='space-y-3'>
            <h2 className='font-poppins text-3xl font-semibold text-brand-ink'>What we do not do</h2>
            <p className='leading-relaxed text-slate-700'>
              We do not operate courses, make eligibility decisions, issue certificates, report
              completions, or provide legal advice. Users should verify eligibility, deadlines,
              pricing, certificate handling, and reporting requirements directly with the court,
              agency, insurer, or course provider before enrolling.
            </p>
          </div>

          <div className='space-y-3'>
            <h2 className='font-poppins text-3xl font-semibold text-brand-ink'>How this site is funded</h2>
            <p className='leading-relaxed text-slate-700'>
              We may earn a commission if you enroll through a partner link. Some offers share
              part of that commission with drivers as a discount. Always check the final price
              with the school before you pay.
            </p>
          </div>
        </PageContainer>
      </section>
    </>
  )
}
