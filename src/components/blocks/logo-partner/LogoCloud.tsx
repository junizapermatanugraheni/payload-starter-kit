'use client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useRef } from 'react'

export type LogoCloudBlockData = {
  id?: string | null
  blockType: 'logoCloud'
  title?: string | null
  appearance?: {
    paddingSize?: 'default' | 'wide' | null
    useBackground?: boolean | null
  } | null
  logos?:
    | {
        id?: string | null
        name: string
        image: { url?: string | null; alt?: string | null } | string | number
      }[]
    | null
}

export const LogoCloud: React.FC<{ block?: LogoCloudBlockData }> = ({ block }) => {
  console.log('LOGO CLOUD BLOCK:', JSON.stringify(block?.appearance, null, 2))
  const sliderRef = useRef<HTMLDivElement>(null)

  const title = block?.title || 'Trusted by 250+ Architects, Designers & Homeowners'
  const paddingSize = block?.appearance?.paddingSize || 'default'
  const useBackground = block?.appearance?.useBackground ?? true

  // Ambil logo dari CMS, atau pakai fallback dummy jika belum ada
  const items =
    block?.logos && block.logos.length > 0
      ? block.logos.map((item) => ({
          name: item.name,
          image:
            typeof item.image === 'string'
              ? item.image
              : typeof item.image === 'object' && item.image !== null
                ? item.image.url || ''
                : '',
        }))
      : [
          { image: '/api/media-preview/logoipsum-428.png', name: 'logoipsum 428' },
          { image: '/api/media-preview/logoipsum-429.png', name: 'logoipsum 429' },
          { image: '/api/media-preview/logoipsum-430.png', name: 'logoipsum 430' },
          { image: '/api/media-preview/logoipsum-431.png', name: 'logoipsum 431' },
          { image: '/api/media-preview/logoipsum-435.png', name: 'logoipsum 435' },
          { image: '/api/media-preview/logoipsum-433.png', name: 'logoipsum 433' },
          { image: '/api/media-preview/logoipsum-436.png', name: 'logoipsum 436' },
          { image: '/api/media-preview/logoipsum-437.png', name: 'logoipsum 437' },
          { image: '/api/media-preview/logoipsum-438.png', name: 'logoipsum 438' },
          { image: '/api/media-preview/logoipsum-441.png', name: 'logoipsum 441' },
          { image: '/api/media-preview/logoipsum-440.png', name: 'logoipsum 440' },
          { image: '/api/media-preview/logoipsum-443.png', name: 'logoipsum 443' },
        ]

  // Mapping class dinamis berdasarkan input CMS
  const paddingClass = paddingSize === 'wide' ? 'px-6 md:px-12' : 'px-6 md:px-12 lg:px-80'
  const bgClass = useBackground ? 'bg-[#f8f7f5]' : 'bg-white'
  const fadeFromLeft = useBackground ? 'from-[#f8f7f5] to-transparent' : 'from-white to-transparent'
  const fadeFromRight = useBackground
    ? 'from-[#f8f7f5] to-transparent'
    : 'from-white to-transparent'

  const scroll = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return
    const scrollAmount = 260
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section className={`my-16 md:my-24${bgClass}`}>
      <div className={`${bgClass} py-8 md:py-10 ${paddingClass}`}>
        {/* Header + Tombol Panah */}
        <div className="flex items-center justify-between gap-4">
          
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
            {title}
          </p>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label="Scroll logos left"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-400 hover:text-neutral-950"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label="Scroll logos right"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-400 hover:text-neutral-950"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Wrapper Slider + Efek Fade Tepi */}
        <div className="relative mt-6">
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r ${fadeFromLeft}`}
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l ${fadeFromRight}`}
          />

          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory items-center gap-10 overflow-x-auto scroll-smooth px-4 py-2 scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, idx) => (
              <div key={idx} className="flex shrink-0 snap-start items-center justify-center">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-6 w-auto max-w-36 object-contain transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-7"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
