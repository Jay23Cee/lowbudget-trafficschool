import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi'

import { CALIFORNIA_ROUTE, getCaliforniaGuideRoute } from '@/lib/routes'

const navigation = [
  { href: CALIFORNIA_ROUTE, label: 'California guide' },
  { href: getCaliforniaGuideRoute('cost'), label: 'Cost & fees' },
  { href: '/#state-guides', label: 'Other states' },
  { href: '/about', label: 'About' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header
      className='sticky top-0 z-40 border-b border-slate-200 bg-white'
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          closeMenu()
          document.getElementById('menu-toggle')?.focus()
        }
      }}
    >
      <div className='mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 md:px-6 md:py-2.5'>
        <Link href='/' onClick={closeMenu} aria-label='Low Budget Traffic School home'>
          <Image
            src='/assets/lowbudget-traffic-school-logo-header.png'
            width={188}
            height={62}
            alt='Low Budget Traffic School'
            className='h-auto w-[148px] sm:w-[166px] md:w-[188px]'
            priority
          />
        </Link>
        <nav aria-label='Main navigation' className='flex items-center gap-3 lg:gap-10'>
          <div id='site-links' className={`${open ? 'grid' : 'hidden'} absolute inset-x-0 top-full border-y border-slate-200 bg-white px-4 py-3 shadow-lg lg:static lg:flex lg:gap-7 lg:border-0 lg:p-0 lg:shadow-none`}>
            {[{ href: '/', label: 'Home' }, ...navigation].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className='py-3 text-[15px] font-semibold text-slate-700 hover:text-teal-800 hover:underline hover:underline-offset-4 lg:first:hidden'
                onClick={closeMenu}
              >
                {label}
              </Link>
            ))}
            <Link href={CALIFORNIA_ROUTE + '#traffic-school-helper'} onClick={closeMenu} className='primary-action sm:hidden'>
              Check my next step <FiArrowRight aria-hidden />
            </Link>
          </div>
          <Link
            href={CALIFORNIA_ROUTE + '#traffic-school-helper'}
            onClick={closeMenu}
            className='hidden min-h-11 items-center gap-3 rounded-lg bg-brand-ink px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 sm:inline-flex'
          >
            Check my next step <FiArrowRight aria-hidden className='text-lg text-brand-primary' />
          </Link>
          <button
            type='button'
            id='menu-toggle'
            aria-controls='site-links'
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
            className='grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-2xl lg:hidden'
          >
            {open ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
          </button>
        </nav>
      </div>
    </header>
  )
}
