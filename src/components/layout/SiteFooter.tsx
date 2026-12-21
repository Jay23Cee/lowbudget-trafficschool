import Link from 'next/link'

import { PageContainer } from '@/components/layout/PageContainer'
import { CALIFORNIA_ROUTE } from '@/lib/routes'

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: CALIFORNIA_ROUTE, label: 'California guide' },
  { href: '/#state-guides', label: 'All states' },
  { href: '/about', label: 'About' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/affiliate-disclosure', label: 'Affiliate disclosure' },
]

export function SiteFooter() {
  return (
    <footer className='bg-brand-ink text-sm text-slate-200'>
      <PageContainer className='grid gap-8 py-10 md:grid-cols-[1.25fr_1fr] md:gap-16'>
        <div>
          <Link href='/' className='font-poppins text-lg font-semibold text-white'>
            Low Budget Traffic School
          </Link>
          <p className='mt-3 max-w-lg leading-relaxed'>
            We publish independent guides. Your court decides eligibility and a licensed school
            provides the course. We may earn a commission if you enroll through a partner link.
          </p>
        </div>
        <nav aria-label='Footer' className='grid grid-cols-2 gap-x-4 gap-y-3'>
          {footerLinks.map(({ href, label }) => (
            <Link key={href} href={href} className='hover:text-brand-primary hover:underline'>{label}</Link>
          ))}
        </nav>
      </PageContainer>
    </footer>
  )
}
