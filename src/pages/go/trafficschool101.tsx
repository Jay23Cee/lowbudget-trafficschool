import { GetServerSideProps } from 'next'

// Legacy links lack a state. Let visitors choose the guide for their ticket.
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  return { redirect: { destination: '/', permanent: false } }
}

export default function TrafficSchool101RedirectPage() {
  return null
}
