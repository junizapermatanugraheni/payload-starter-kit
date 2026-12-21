import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
// Sesuaikan path import ke file Hero barumu:
import { HeroSection } from '@/components/blocks/hero/HeroSection'
import { LogoCloud } from '@/components/blocks/logo-partner/LogoCloud'
import { FeatureGrid } from '@/components/blocks/featured-grid/FeaturedGrid'
import { CtaBanner } from '@/components/blocks/cta-banner/CtaBanner'
import { StepsList } from '@/components/blocks/steps-list/StepsList'
import { Testimonials } from '@/components/blocks/testimonials/Testimonials'

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const page = result.docs[0]

  if (!page) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      {(page.layout || []).map((block, index) => {
        switch (block.blockType) {
          case 'hero':
            return <HeroSection key={block.id || index} {...block} />
          // Nanti section lain tinggal tambah di sini:
          // case 'featureGrid':
          //   return <FeatureGrid key={block.id || index} {...block} />
          case 'logoCloud':
            return <LogoCloud key={block.id || index} block={block} />

          case 'featureGrid':
            return <FeatureGrid key={block.id || index} block={block} />

          case 'ctaBanner':
            return <CtaBanner key={block.id || index} block={block} />

          case 'stepsList':
            return <StepsList key={block.id || index} block={block} />

          case 'testimonials':
            return <Testimonials key={block.id || index} block={block} />
          default:
            return null
        }
      })}
    </main>
  )
}
