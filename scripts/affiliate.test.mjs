import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import ts from 'typescript'

// Exercise the production validator with fixtures without changing the live review.
// Compile in memory because Node 20 cannot import TypeScript files directly.
const source = await readFile(new URL('../src/data/affiliate-links.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
})
const { getVerifiedOffer } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputText).toString('base64')
)

const course = 'https://www.trafficschool101.com/california-traffic-school/internet-traffic-school-t101.php'
const endpoint = 'https://www.trafficschool101affiliate.com/affiliates/scripts/click.php'
const tracking = '?a_aid=6466716d66623&a_bid=57269267'
const review = {
  status: 'verified',
  providerName: 'Example school',
  licenseNumber: 'Example license',
  businessAddress: 'Example office',
  lastVerified: '2026-01-01',
  destinationUrl: endpoint + tracking + '&desturl=' + encodeURIComponent(course),
}

test('only a verified California offer can advertise the selected discount', () => {
  const offer = getVerifiedOffer('california', review)
  assert.equal(offer.discountPercent, 20)
  assert.equal(offer.destinationUrl, review.destinationUrl)
  assert.equal(offer.providerName, review.providerName)
  assert.equal(getVerifiedOffer('texas', review), undefined)
  assert.equal(getVerifiedOffer('california', { status: 'pending' }), undefined)
  for (const field of ['providerName', 'licenseNumber', 'businessAddress', 'lastVerified']) {
    assert.equal(getVerifiedOffer('california', { ...review, [field]: ' ' }), undefined)
  }
  for (const date of ['invalid', '2026-02-30', '2999-01-01']) {
    assert.equal(getVerifiedOffer('california', { ...review, lastVerified: date }), undefined)
  }
})

test('rejects legacy, ambiguous, off-site and non-California destinations', () => {
  const { destinationUrl } = review
  for (const invalid of [
    'invalid',
    'https://www.traffic101.com/' + tracking,
    destinationUrl.replace('https:', 'http:'),
    destinationUrl.replace('trafficschool101affiliate.com', 'trafficschool101affiliate.com.example.org'),
    destinationUrl.replace('trafficschool101.com', 'example.org'),
    destinationUrl + '&desturl=https://example.org',
    destinationUrl.replace('www.', 'user@www.'),
    destinationUrl.replace('california', 'texas'),
    destinationUrl.replace('57269267', 'eda15e51'),
    destinationUrl.replace('6466716d66623', 'other'),
    destinationUrl + '&a_bid=57269267',
    destinationUrl + '&next=https://example.org/',
    destinationUrl + '#other',
  ]) {
    assert.equal(getVerifiedOffer('california', { ...review, destinationUrl: invalid }), undefined)
  }
})

const origin = process.env.TEST_ORIGIN

test('redirects drop visitor query parameters and preserve the reviewed destination', {
  skip: !origin,
}, async () => {
  const california = getVerifiedOffer('california')
  const destinations = {
    california: california?.destinationUrl ?? '/online-traffic-school/california#provider',
    'new-york': '/online-traffic-school/new-york',
    texas: '/online-traffic-school/texas',
    trafficschool101: '/',
  }

  for (const [slug, expected] of Object.entries(destinations)) {
    const url = new URL('/go/' + slug, origin)
    url.search = '?a_aid=other&a_bid=other&state=california&ticket=example&desturl=https://example.org'
    const response = await fetch(url, { redirect: 'manual' })
    assert.equal(response.status, 307, slug)
    assert.equal(response.headers.get('location'), expected, slug)
    assert.match(response.headers.get('x-robots-tag'), /noindex/)
  }

  const missing = await fetch(new URL('/go/not-a-state', origin), { redirect: 'manual' })
  assert.equal(missing.status, 404)
})
