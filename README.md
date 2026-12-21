# Low Budget Traffic School

Low Budget Traffic School is an independent referral publisher built with the Next.js Pages Router and TypeScript. The site helps drivers check court instructions, compare costs and find official resources. It does not enroll students, operate courses, issue certificates or collect case details.

## Development

Use Node.js 20 or newer, npm and the committed lockfile.

```sh
npm ci
npm run dev
```

Run `npm run verify` before publishing. It runs ESLint, the TypeScript and unit checks, a production build and HTTP tests against a temporary local production server. Use `npm run test:site` to repeat the integrated tests against the latest build. `npm run start` runs the production site locally.

## Pages and search

- The homepage focuses on California and links to all 50 state guides via `/#state-guides`.
- `/online-traffic-school/california` is the statewide guide. `/california` and `/About` permanently redirect to the canonical California and About pages.
- The county guides and articles at `/online-traffic-school/california/[guide]` come from `src/data/california-guides.ts`. Update each guide’s source links and review date when rechecking it.
- The 50 Markdown files in `src/content/states` supply state metadata, answers, and guide text. The California page has a dedicated interactive template. The other states use the shared state template. The generator only fills missing files with an introductory checklist.
- `/sitemap.xml` contains the five core pages, 50 state guides and eight California guides. Redirects, errors and referral paths are excluded. Update the route tests when adding pages.
- Set `NEXT_PUBLIC_SITE_URL` to the public origin without a path, query or fragment. The default matches the live www domain and public robots file.

## Referrals

The California campaign is pending review. Until the review passes, no partner offer appears. State referral paths redirect to the corresponding guide, the generic legacy referral returns to the homepage and invalid states return 404.

The [release checklist](docs/repo-audit.md) describes how to verify the offer. The public campaign IDs belong to referral URLs. Never commit account credentials, private keys, contact details from customers or dashboard exports.

## Optional analytics

Leave `NEXT_PUBLIC_GA_MEASUREMENT_ID` empty to omit Google Analytics. To enable it, verify the web stream belongs to this site and configure its public G- measurement ID at build time. Disable history-based page changes in GA4 enhanced measurement to avoid duplicates with our manual page views. Disable automatic outbound, search and form tracking so the measured events stay limited to the intended interactions. Check the privacy notice and consent requirements before activation.

Use DebugView to verify one `page_view` for each public page navigation, `county_select` for county links, `court_resource_click` for government links and `affiliate_cta_click` for actual partner clicks. Hash-only navigation and checklist answers should generate no page views or answer events. Sales and earnings come from the partner dashboard.

## Publishing

Use a Node-capable Next.js host. Static export cannot serve the sitemap or referral handlers. Keep secrets, local caches, build output and unrelated draft media out of deployments. Review [release checks](docs/repo-audit.md) and the [organic promotion kit](docs/california-organic-launch.md) before promoting a page.
