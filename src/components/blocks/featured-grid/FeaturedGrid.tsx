'use client'

import { ChevronDown, ChevronLeft, ChevronRight, Rocket, Search } from 'lucide-react'
import React, { useRef } from 'react'

type MediaField = { url?: string | null; alt?: string | null } | string | number | null | undefined

export type FeatureGridBlockData = {
  id?: string | null
  blockType: 'featureGrid'
  layoutVariant?: 'grid' | 'split-image' | null
  appearance?: {
    badgeStyle?:
      'sales-growth' | 'finance-analytics' | 'company-profile' | 'product-showcase' | null
    numberBgColor?: 'neutral' | 'forest' | 'wood' | 'orange' | 'peach' | null
  } | null
  eyebrow?: string | null
  headline: string
  subheadline?: string | null
  features?:
    | {
        id?: string | null
        title: string
        description: string
      }[]
    | null
  mainImage?: MediaField
  insetImage?: MediaField
}

function getMediaUrl(media: MediaField, fallback: string) {
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media !== null && media.url) return media.url
  return fallback
}

const NUMBER_BG_CLASSES: Record<string, string> = {
  neutral: 'bg-neutral-100 text-neutral-800',
  forest: 'bg-[#1a2e26] text-white',
  wood: 'bg-[#6A3D04] text-white',
  orange: 'bg-orange-100 text-orange-700',
  peach: 'bg-[#F3C7AA] text-[#162822]',
}

export const FeatureGrid: React.FC<{ block?: FeatureGridBlockData }> = ({ block }) => {
  const sliderRef = useRef<HTMLDivElement>(null)
  const verticalListRef = useRef<HTMLDivElement>(null)

  const layoutVariant = block?.layoutVariant || 'grid'
  const badgeStyle = block?.appearance?.badgeStyle || 'company-profile'
  const numberBgColor = block?.appearance?.numberBgColor || 'neutral'
  const numberBadgeClass = NUMBER_BG_CLASSES[numberBgColor] || NUMBER_BG_CLASSES.neutral

  const eyebrow = block?.eyebrow || 'Our Core Capabilities'
  const headline = block?.headline || 'Sustainable Innovation at Every Scale'
  const subheadline =
    block?.subheadline ||
    'Backed by 300+ specialists, we deliver energy-efficient solutions trusted by homeowners and forward-thinking enterprises alike.'

  const items =
    block?.features && block.features.length > 0
      ? block.features
      : [
          {
            title: 'Eco-Engineered Systems',
            description:
              'Reduce operational energy waste by up to 38% without compromising daily comfort.',
          },
          {
            title: 'Dedicated Expert Team',
            description:
              'Certified engineers and consultants guide your project from audit to maintenance.',
          },
          {
            title: 'Enterprise-Ready Reliability',
            description:
              'Proven infrastructure and 4.9/5 client satisfaction across 1,240+ installations.',
          },
          {
            title: 'Transparent Reporting',
            description: 'Track real-time savings and system health from one clean dashboard.',
          },
        ]

  const isScrollable = items.length > 3
  const mainImgUrl = getMediaUrl(block?.mainImage, '/api/media-preview/living_room.jpg')
  const insetImgUrl = getMediaUrl(block?.insetImage, '/api/media-preview/sofa.jpg')

  // Render Eyebrow sesuai gaya masing-masing Hero template
  const renderEyebrow = (centered = false) => {
    if (!eyebrow) return null

    if (badgeStyle === 'sales-growth') {
      return (
        <div
          className={`flex items-center gap-3 sm:gap-4 ${centered ? 'justify-center' : 'justify-start'}`}
        >
          <span className="h-px w-10 sm:w-16 bg-linear-to-r from-transparent to-orange-400/80" />
          <span className="text-xs sm:text-sm font-medium tracking-wide text-neutral-800">
            {eyebrow}
          </span>
          <span className="h-px w-10 sm:w-16 bg-linear-to-l from-transparent to-orange-400/80" />
        </div>
      )
    }

    if (badgeStyle === 'finance-analytics') {
      return (
        <div className={`inline-flex w-fit items-center ${centered ? 'mx-auto' : ''}`}>
          <span className="inline-flex items-center gap-2 rounded-full bg-peach px-3.5 py-1.5 text-xs font-medium text-forest-dark">
            <Rocket className="h-3.5 w-3.5 shrink-0 fill-current" />
            {eyebrow}
          </span>
        </div>
      )
    }

    if (badgeStyle === 'product-showcase') {
      return (
        <div className={`inline-flex items-center gap-2 ${centered ? 'mx-auto' : ''}`}>
          <span className="rounded-lg bg-wood p-2">
            <Search className="text-white" size={14} />
          </span>
          <span className="rounded-lg bg-[#f8f8f8] px-3 py-1.5 text-xs font-semibold text-neutral-900">
            {eyebrow}
          </span>
        </div>
      )
    }

    // Default: company-profile
    return (
      <div className={`inline-flex w-fit items-center ${centered ? 'mx-auto' : ''}`}>
        <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800/30 px-3.5 py-1.5 text-xs font-medium text-neutral-900">
          {eyebrow}
        </span>
      </div>
    )
  }

  const scrollHorizontal = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    })
  }

  const scrollVerticalDown = () => {
    if (!verticalListRef.current) return
    verticalListRef.current.scrollBy({
      top: 140,
      behavior: 'smooth',
    })
  }

  // TAMPILAN 1: Centered Grid (Slider otomatis jika > 3 card)
  if (layoutVariant === 'grid') {
    return (
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {renderEyebrow(true)}
            <h2 className="my-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              {headline}
            </h2>
            <p className="mx-auto max-w-2xl text-base font-light text-neutral-500">{subheadline}</p>
          </div>

          {isScrollable ? (
            <div className="relative mt-10">
              {/* Tombol Navigasi Slider */}
              <div className="mb-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => scrollHorizontal('left')}
                  aria-label="Scroll features left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-400 hover:text-neutral-950"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollHorizontal('right')}
                  aria-label="Scroll features right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-400 hover:text-neutral-950"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div
                ref={sliderRef}
                className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden"
              >
                {items.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="w-[85%] shrink-0 snap-start rounded-2xl border border-neutral-200 bg-white p-6 text-left transition hover:border-neutral-300 hover:shadow-sm sm:w-[46%] lg:w-[31.8%]"
                  >
                    <div
                      className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold ${numberBadgeClass}`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {items.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 text-left transition hover:border-neutral-300 hover:shadow-sm"
                >
                  <div
                    className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold ${numberBadgeClass}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  // TAMPILAN 2: Split Content + Inset Image (Scroll vertikal jika > 3 card)
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          {renderEyebrow(false)}
          <h2 className="my-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {headline}
          </h2>
          <p className="max-w-xl text-base font-light text-neutral-500">{subheadline}</p>

          <div className="relative mt-8">
            <div
              ref={verticalListRef}
              className={`flex flex-col gap-4 ${
                isScrollable
                  ? 'max-h-85 overflow-y-auto pr-2 scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden'
                  : ''
              }`}
            >
              {items.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="flex gap-4 rounded-2xl border border-neutral-200 p-4 transition hover:border-neutral-300 hover:bg-neutral-50/50"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${numberBadgeClass}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-neutral-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Indikator Fade + Tombol Panah Bawah jika card > 3 */}
            {/* {isScrollable && (
              <div className="mt-2 flex items-center justify-center">
                <button
                  type="button"
                  onClick={scrollVerticalDown}
                  aria-label="Scroll down for more features"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-medium text-neutral-700 shadow-xs transition hover:border-neutral-400 hover:text-neutral-950"
                >
                  <span>More features</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            )} */}
          </div>
        </div>

        <div>
          <div
            className="relative min-h-96 overflow-hidden rounded-3xl bg-neutral-900 bg-cover bg-center bg-no-repeat md:min-h-135"
            style={{ backgroundImage: `url('${mainImgUrl}')` }}
          >
            {/* Inset Image di pojok kiri bawah */}
            <div className="absolute bottom-0 left-0 z-20 w-52 rounded-tr-3xl bg-white pr-3 pt-3 sm:w-72 sm:pr-4 sm:pt-4">
              <img
                src={insetImgUrl}
                alt="Feature detail"
                className="h-32 w-full rounded-2xl object-cover sm:h-44"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
