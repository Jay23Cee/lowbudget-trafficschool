# California release checklist

## Baseline from December 21, 2026

Search Console showed 146 impressions, no clicks and an average position of 29 for September 20 through December 19. Eight pages were indexed on December 17. The affiliate panel showed 178 all-time clicks, including 134 marked unique, and no sales. The reports cover different periods and can include different traffic sources.

## Review the referral before enabling it

1. Reconfirm the active California campaign in Traffic101's Banners & Links panel. Its description offers a 20% customer discount with commission based on 30% of the regular course price. The saved `CALIFORNIA_REFERRAL_URL` came from the Dynamic Link tool for the California internet course on December 21, 2026. It is pending review.
2. Confirm the exact school name, principal office and license number against the [DMV list](https://www.dmv.ca.gov/portal/vehicle-industry-services/occupational-licensing/occupational-license-lookup/traffic-school-list/). Confirm online instruction and the provider's advertising rules. Check the proposed copy against [California’s advertising rule](https://govt.westlaw.com/calregs/Document/I64516F635A1E11EC8227000D3A7C4BC3?needToInjectTerms=False&originationContext=document&transitionType=StatuteNavigator&viewType=FullText).
3. Use the merchant's approved test procedure or request a demonstration of the final California checkout and partner attribution. Confirm the percentage, mandatory fees, completion trigger and correct credited account. A matching referral ID or a visible click alone cannot establish these. Avoid real student records, payments or self-referral sales.
4. Only after these checks, replace the pending review in `src/data/affiliate-links.ts` with a verified record containing `destinationUrl: CALIFORNIA_REFERRAL_URL`, provider name, license number, business address and ISO review date. If the approved link changes, update the pinned URL and its tests before activating.
5. Run `npm run verify` and use the California checklist in a preview. Confirm the offer appears only after all five checks are clear. Verify that an uncertain answer hides it and no visitor parameters reach the destination. Revert the review to pending if pricing, licensing or attribution becomes uncertain.

### Draft request for Traffic101 support

**Subject — California discount and referral verification for Low Budget Traffic School**

Hi Traffic101 team,

We’re preparing a California traffic school guide for lowbudgettrafficschool.com. We generated a Dynamic Link to your California internet course using banner 57269267. Could you help us verify it before launch?

- Can you demonstrate the 20% customer discount at checkout, including the regular tuition, discounted tuition and any mandatory charges?
- How can we confirm attribution to our account without a live student enrollment or a self-referral? Please confirm the commission basis and when a referral earns credit.
- What school name, California license number, principal office address and advertising disclosures should accompany the link?

Thanks for your help,

Low Budget Traffic School

## Publish and check search coverage

- Recheck dated county sources and links before publication. Run `npm run verify`. Review the homepage, mobile menu, state directory, county guides and checklist on desktop and phone sizes.
- Release to the existing Vercel project. Verify the live root, canonical California page, sample county guide, legacy redirects and sitemap. If checks fail, restore the previous production deployment and investigate before submitting the sitemap.
- Submit [the canonical sitemap](https://www.lowbudgettrafficschool.com/sitemap.xml) in the domain property after verifying the new URLs are live. Check the sitemap processing status. Inspect the homepage, statewide guide and three county pages in Search Console. Review crawl and canonical results before requesting indexing.
- Count impressions and clicks by landing page each week. When analytics is enabled, compare guide visits, county selections and outbound referrals with aggregate partner results. Track completed sales separately from clicks.
- Use the first 90 days to assess the four priority guides, 1,000 monthly impressions, 30 monthly Google clicks, 15 credited referrals and the first commission. These are working goals. Use observed query and county demand to choose the next guide.
