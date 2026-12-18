import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { HeroSection, type HeroBlockData } from '@/components/blocks/HeroSection'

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
        if (block.blockType === 'hero') {
          return <HeroSection key={block.id || index} block={block as unknown as HeroBlockData} />
        }

        return null
      })}
    </main>
  )
}
