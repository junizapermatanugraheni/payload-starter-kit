export type HeroPreset =
  'sales-growth' | 'finance-analytics' | 'company-profile' | 'product-showcase'

export interface HeroCta {
  label?: string | null
  href?: string | null
  duration?: string | null
}

export interface HeroStatItem {
  value: string
  label: string
}

export interface HeroMediaItem {
  logo?: unknown
  alt?: string | null
}

export interface HeroProps {
  designPreset: HeroPreset
  badgeText?: string | null
  headline?: string | null
  subheadline?: string | null
  primaryCta?: HeroCta | null
  secondaryCta?: HeroCta | null
  backgroundImage?: unknown

  // sales-growth
  leftMedia?: unknown
  rightMedia?: unknown
  trustedTitle?: string | null
  clientLogos?: HeroMediaItem[] | null

  // finance-analytics
  portraitWoman?: unknown
  portraitMan?: unknown

  // company-profile
  employeeCard?: {
    image?: unknown
    label?: string | null
    value?: string | null
    description?: string | null
  } | null
  customerCard?: {
    image?: unknown
    label?: string | null
    value?: string | null
    rating?: string | null
  } | null
  savingsCard?: {
    label?: string | null
    value?: string | null
    trend?: string | null
  } | null

  // product-showcase
  stats?: HeroStatItem[] | null
}
