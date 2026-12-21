import { useState } from 'react'
import { FiExternalLink } from 'react-icons/fi'

import { AffiliateButton } from '@/components/AffiliateButton'
import { getVerifiedOffer } from '@/data/affiliate-links'
import { CALIFORNIA_TICKET_HELPER_STEPS, getHelperResult, HelperAnswers } from '@/data/california-funnel'

const schoolListUrl = 'https://www.dmv.ca.gov/portal/vehicle-industry-services/occupational-licensing/occupational-license-lookup/traffic-school-list/'

const options = [
  { label: 'Yes', value: 'yes' },
  { label: 'No', value: 'no' },
  { label: 'Not sure', value: 'not-sure' },
] as const

const guidance = {
  incomplete: {
    title: 'What should I check next?',
    body: 'Use the five questions to find your next step. Only the court can confirm your eligibility.',
  },
  court: {
    title: 'Check with your court first',
    body: 'Ask the traffic clerk to confirm permission and deadlines for your specific case before paying a school.',
  },
  school: {
    title: 'Check the school’s license',
    body: 'Select internet instruction on the DMV list. Match the name and license number with the school you plan to use.',
  },
  review: {
    title: 'Review the course price and reporting',
    body: 'Check the full cost, the refund policy and how the school sends your completion record. Leave enough time for your court to receive it.',
  },
}

export function CaliforniaTicketHelper() {
  const [answers, setAnswers] = useState<HelperAnswers>({})
  const count = Object.keys(answers).length
  const result = getHelperResult(answers)
  const provider = getVerifiedOffer('california')

  return (
    <section id='traffic-school-helper' aria-labelledby='helper-title'>
      <h2 className='section-heading' id='helper-title'>Check your next step</h2>
      <p className='mt-3 leading-relaxed text-slate-600'>
        Your answers stay on this page. You won’t need your ticket or license number.
      </p>
      <div className='mt-6 grid items-start gap-7 lg:grid-cols-[1.3fr_1fr] lg:gap-12'>
        <div className='divide-y divide-slate-200 border-y border-slate-200'>
          {CALIFORNIA_TICKET_HELPER_STEPS.map((step, index) => (
            <div key={step.id} className='py-5'>
              <fieldset>
                <legend className='font-semibold leading-relaxed'>
                  {index + 1}. {step.question}
                </legend>
                {'hint' in step && <p className='mt-1 text-sm leading-6 text-slate-600'>{step.hint}</p>}
                {step.id === 'providerVerification' && provider && (
                  <p className='mt-2 text-sm leading-6 text-slate-700'>
                    If you’re considering our affiliate partner, look for {provider.providerName} on the{' '}
                    <a className='guide-link' href={schoolListUrl}>DMV list</a> and match license {provider.licenseNumber} and the office at {provider.businessAddress}.
                  </p>
                )}
                <div className='mt-3 flex flex-wrap gap-2'>
                  {options.map(option => (
                    <button
                      type='button'
                      key={option.value}
                      aria-pressed={answers[step.id] === option.value}
                      className='min-h-11 min-w-[4.5rem] rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold hover:border-teal-700 aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white'
                      onClick={() => setAnswers(current => ({ ...current, [step.id]: option.value }))}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          ))}
        </div>
        <aside className='rounded-2xl border border-brand-border bg-white p-6 shadow-sm lg:sticky lg:top-28'>
          <div role='status' aria-atomic='true'>
            <p className='eyebrow'>{count} of {CALIFORNIA_TICKET_HELPER_STEPS.length} answered</p>
            <h3 className='mt-3 font-poppins text-xl font-semibold'>{guidance[result].title}</h3>
            <p className='mt-2 leading-7 text-slate-700'>{guidance[result].body}</p>
          </div>
          <div className='mt-5'>
            <a className='guide-link min-h-11' href='https://courts.ca.gov/find-your-court'>
              Find your court <FiExternalLink aria-hidden />
            </a>
          </div>
          <div id='provider'>
            <a className='guide-link min-h-11' href={schoolListUrl}>
              Find a DMV-licensed school <FiExternalLink aria-hidden />
            </a>
            <p className='mt-1 text-sm leading-6 text-slate-600'>
              Select internet instruction to compare online schools. Confirm the total cost with the school.
            </p>
            {result === 'review' && <AffiliateButton />}
          </div>
          {count > 0 && (
            <button className='mt-4 min-h-11 text-sm font-medium underline underline-offset-4' type='button' onClick={() => setAnswers({})}>
              Clear answers
            </button>
          )}
        </aside>
      </div>
    </section>
  )
}
