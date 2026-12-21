import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import test from 'node:test'
import html from 'next/dist/compiled/node-html-parser/index.js'

const origin = process.env.TEST_ORIGIN
const california = '/online-traffic-school/california'
const pilots = [
  'torrance', 'long-beach', 'inglewood',
  'compton', 'bellflower', 'westminster',
  'los-angeles-county', 'orange-county', 'san-diego-county',
  'cost', 'eligibility', 'check-completion', '18-month-rule', 'deadline',
].map(slug => california + '/' + slug)
const offers = 'a[href^="/go/"], a[rel~="sponsored"], a[data-affiliate-label]'

async function request(path, status = 200) {
  const response = await fetch(new URL(path, origin), {
    redirect: 'manual',
    signal: AbortSignal.timeout(15000),
  })
  assert.equal(response.status, status, path)
  return response
}

test('sitemap lists exactly 69 canonical URLs and each page is indexable', { skip: !origin }, async () => {
  const states = (await readdir('src/content/states'))
    .filter(name => name.endsWith('.md'))
    .map(name => '/online-traffic-school/' + name.slice(0, -3))
  const paths = ['/', '/about', '/terms', '/privacy', '/affiliate-disclosure', ...states, ...pilots]
  const site = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://www.lowbudgettrafficschool.com')
  const sitemap = await request('/sitemap.xml')
  assert.match(sitemap.headers.get('content-type'), /xml/)
  const xml = html.parse(await sitemap.text())
  assert.equal(xml.querySelector('urlset').getAttribute('xmlns'), 'http://www.sitemaps.org/schemas/sitemap/0.9')
  const urls = xml.querySelectorAll('urlset > url > loc').map(node => node.text)
  assert.equal(states.length, 50)
  assert.equal(new Set(urls).size, 69)
  assert.deepEqual(urls.sort(), paths.map(path => site.origin + path).sort())

  const titles = new Set()
  const descriptions = new Set()
  const anchorsByPath = new Map()
  const internalLinks = []
  for (const path of paths) {
    const response = await request(path)
    const page = html.parse(await response.text())
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i, path)
    assert.doesNotMatch(page.querySelector('meta[name="robots"]')?.getAttribute('content') || '', /noindex/i, path)
    assert.equal(page.querySelectorAll('h1').length, 1, path)
    const canonical = page.querySelectorAll('link[rel="canonical"]').map(tag => tag.getAttribute('href'))
    assert.deepEqual(canonical, [site.origin + path], path)
    const title = page.querySelector('title')?.text.trim()
    const description = page.querySelector('meta[name="description"]')?.getAttribute('content')?.trim()
    assert.ok(title && !titles.has(title), 'Empty or duplicate title on ' + path)
    assert.ok(description && !descriptions.has(description), 'Empty or duplicate description on ' + path)
    titles.add(title)
    descriptions.add(description)
    anchorsByPath.set(path, new Set(page.querySelectorAll('[id]').map(node => node.id)))
    for (const link of page.querySelectorAll('a[href]')) {
      const target = new URL(link.getAttribute('href'), site.origin + path)
      if (target.origin === site.origin) internalLinks.push({ path, target })
    }
    for (const landmark of ['header', 'footer']) {
      assert.equal(page.querySelector(landmark).querySelectorAll(offers).length, 0, path)
    }
    if (path !== california) assert.equal(page.querySelectorAll(offers).length, 0, path)
    if (path === '/') {
      const links = new Set(page.querySelectorAll('main a').map(link => link.getAttribute('href')))
      for (const guide of [...states, ...pilots]) assert.ok(links.has(guide), 'Missing home link to ' + guide)
    }
  }
  for (const { path, target } of internalLinks) {
    const anchors = anchorsByPath.get(target.pathname)
    assert.ok(anchors, 'Missing internal page from ' + path + ' to ' + target.href)
    if (target.hash) {
      assert.ok(anchors.has(decodeURIComponent(target.hash.slice(1))), 'Missing section from ' + path + ' to ' + target.href)
    }
  }
})

test('legacy pages redirect once and unknown guides return 404', { skip: !origin }, async () => {
  for (const [source, target] of [['/california', california], ['/About', '/about']]) {
    const response = await request(source, 308)
    const destination = new URL(response.headers.get('location'), origin)
    // NextURL normalizes the local middleware host to localhost.
    if (destination.hostname === 'localhost' && new URL(origin).hostname === '127.0.0.1') {
      destination.hostname = '127.0.0.1'
    }
    assert.equal(destination.href, new URL(target, origin).href)
    await request(target)
  }
  for (const path of ['/online-traffic-school/unknown', california + '/unknown']) {
    const page = html.parse(await (await request(path, 404)).text())
    assert.equal(page.querySelectorAll(offers).length, 0)
  }
})
