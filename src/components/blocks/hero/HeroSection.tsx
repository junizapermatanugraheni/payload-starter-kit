import { type ComponentType } from 'react'
import { type HeroPreset, type HeroProps } from './types'
import { HeroSales } from './HeroSales'
import { HeroFinance } from './HeroFinance'
import { HeroCompany } from './HeroCompany'
import { HeroProduct } from './HeroProduct'


const HERO_VARIANTS: Record<HeroPreset, ComponentType<HeroProps>> = {
  'sales-growth': HeroSales,
  'finance-analytics': HeroFinance,
  'company-profile': HeroCompany,
  'product-showcase': HeroProduct,
}

export function HeroSection(props: HeroProps) {
  const Component = HERO_VARIANTS[props.designPreset] ?? HeroSales
  return <Component {...props} />
}