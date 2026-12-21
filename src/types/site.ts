export interface StateFaqItem {
  question: string
  answer: string
}

export interface StateContentFrontmatter {
  stateName: string
  slug: string
  seoTitle: string
  seoDescription: string
  hero: string
  intro: string
  eligibility: string
  faq: StateFaqItem[]
  lastReviewed: string
}

export interface StateContentDocument extends StateContentFrontmatter {
  body: string
  sourceFile: string
}

export interface SeoPageMeta {
  title: string
  description: string
  canonical: string
  openGraphImage: string
}
