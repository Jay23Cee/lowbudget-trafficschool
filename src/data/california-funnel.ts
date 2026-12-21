export const CALIFORNIA_TICKET_HELPER_STEPS = [
  {
    id: 'courtAllowed',
    question: 'Has your court confirmed that you can attend traffic school?',
    clearAnswer: 'yes',
  },
  {
    id: 'deadlineKnown',
    question: 'Do you know your completion deadline and have time to meet it?',
    clearAnswer: 'yes',
  },
  {
    id: 'commercialConcern',
    question: 'Is a commercial license, commercial vehicle or serious violation involved?',
    clearAnswer: 'no',
  },
  {
    id: 'priorTrafficSchool',
    question: 'Did you choose or attend traffic school for another violation within the 18 months before this one?',
    hint: 'Compare the two violation dates, regardless of when you finished the course.',
    clearAnswer: 'no',
  },
  {
    id: 'providerVerification',
    question: 'Have you checked your school’s license and online course on the DMV list?',
    clearAnswer: 'yes',
  },
] as const

type Step = (typeof CALIFORNIA_TICKET_HELPER_STEPS)[number]
export type HelperAnswers = Partial<Record<Step['id'], 'yes' | 'no' | 'not-sure'>>

export function getHelperResult(answers: HelperAnswers) {
  const pendingCourtQuestion = CALIFORNIA_TICKET_HELPER_STEPS.some(step =>
    step.id !== 'providerVerification' && answers[step.id] && answers[step.id] !== step.clearAnswer
  )
  if (pendingCourtQuestion) return 'court'
  if (CALIFORNIA_TICKET_HELPER_STEPS.some(step => !answers[step.id])) return 'incomplete'
  if (answers.providerVerification !== 'yes') return 'school'
  return 'review'
}
