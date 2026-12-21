'use client'

import { ChevronLeft, ChevronRight, Users } from 'lucide-react'
import React, { useState } from 'react'

type MediaField = { url?: string | null; alt?: string | null } | string | number | null | undefined

export type TestimonialTheme = 'wood' | 'forest' | 'navy' | 'neutral'

export type TestimonialItemData = {
  id?: string | null
  quote: string
  name: string
  role: string
  image?: MediaField
}

export type TestimonialsBlockData = {
  id?: string | null
  blockType: 'testimonials'
  appearance?: {
    theme?: TestimonialTheme | null
  } | null
  eyebrow?: string | null
  headline: string
  subheadline?: string | null
  items?: TestimonialItemData[] | null
}

function getMediaUrl(media: MediaField, fallback: string) {
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media !== null && media.url) return media.url
  return fallback
}

const THEME_STYLES: Record<
  TestimonialTheme,
  {
    eyebrowBg: string
    imageBorder: string
    heading: string
    quoteMark: string
    dotActive: string
    navBtnHover: string
  }
> = {
  wood: {
    eyebrowBg: 'bg-wood',
    imageBorder: 'border-wood',
    heading: 'text-[#2C1E14]',
    quoteMark: 'text-[#6A3D04]/25',
    dotActive: 'bg-wood',
    navBtnHover: 'hover:border-wood hover:text-wood',
  },
  forest: {
    eyebrowBg: 'bg-[#1a2e26]',
    imageBorder: 'border-[#1a2e26]',
    heading: 'text-[#162822]',
    quoteMark: 'text-[#1a2e26]/20',
    dotActive: 'bg-[#1a2e26]',
    navBtnHover: 'hover:border-[#1a2e26] hover:text-[#1a2e26]',
  },
  navy: {
    eyebrowBg: 'bg-[#16273B]',
    imageBorder: 'border-[#E58A7E]',
    heading: 'text-[#16273B]',
    quoteMark: 'text-[#E58A7E]/35',
    dotActive: 'bg-[#16273B]',
    navBtnHover: 'hover:border-[#16273B] hover:text-[#16273B]',
  },
  neutral: {
    eyebrowBg: 'bg-neutral-900',
    imageBorder: 'border-orange-500',
    heading: 'text-neutral-900',
    quoteMark: 'text-orange-500/25',
    dotActive: 'bg-orange-500',
    navBtnHover: 'hover:border-orange-500 hover:text-orange-500',
  },
}

const DEFAULT_ITEMS: TestimonialItemData[] = [
  {
    id: 'default-1',
    quote:
      'The finished living room matched the 3D concept down to the exact walnut grain and lighting warmth. They handled every contractor seamlessly and finished two days ahead of schedule.',
    name: 'Rina Kusuma',
    role: 'Homeowner, Jakarta',
    image: '/api/media-preview/potrait-woman.jfif',
  },
  {
    id: 'default-2',
    quote:
      'We needed our boutique studio to feel calm yet functional within a tight six-week window. Their material samples and spatial layout completely elevated how our clients experience the space.',
    name: 'Daniel Tan',
    role: 'Founder, Studio Kama',
    image: '/api/media-preview/portrait-man.jfif',
  },
  {
    id: 'default-3',
    quote:
      'Zero hidden costs and constant weekly updates. Knowing our budget and timeline were actually respected made the entire renovation genuinely enjoyable.',
    name: 'Maya Pratama',
    role: 'Homeowner, Bandung',
    image: '/api/media-preview/potrait-woman.jfif',
  },
]

export const Testimonials: React.FC<{ block?: TestimonialsBlockData }> = ({ block }) => {
  const themeKey: TestimonialTheme = block?.appearance?.theme || 'wood'
  const styles = THEME_STYLES[themeKey] || THEME_STYLES.wood

  const eyebrow = block?.eyebrow || 'Client Stories'
  const headline = block?.headline || 'Spaces Our Clients Love Living In'
  const subheadline =
    block?.subheadline ||
    'Hear from homeowners and business owners who trusted us to bring their interiors to life.'
  const items = block?.items && block.items.length > 0 ? block.items : DEFAULT_ITEMS

  const [activeIndex, setActiveIndex] = useState(Math.floor(items.length / 2))

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1))
  }

  const getOffset = (idx: number) => {
    const total = items.length
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <section className="overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Eyebrow */}
        {eyebrow && (
          <div className="flex items-center gap-2">
            <span className={`rounded-lg p-2 ${styles.eyebrowBg}`}>
              <Users className="text-white" size={15} />
            </span>
            <span className="rounded-lg bg-[#f8f8f8] px-3 py-2 text-xs font-semibold text-neutral-900">
              {eyebrow}
            </span>
          </div>
        )}

        {/* Headline */}
        <h2
          className={`mt-6 max-w-2xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl ${styles.heading}`}
        >
          {headline}
        </h2>

        {/* Subheadline */}
        {subheadline && (
          <p
            className={`mt-4 max-w-lg text-pretty text-sm font-light leading-relaxed opacity-80 sm:text-base ${styles.heading}`}
          >
            {subheadline}
          </p>
        )}

        {/* Area Slider */}
        <div className="relative mt-16 w-full py-8 sm:py-14">
          <div className="relative mx-auto flex min-h-90 max-w-5xl items-center justify-center sm:min-h-70">
            {items.map((item, idx) => {
              const offset = getOffset(idx)
              const isActive = offset === 0
              const isLeft = offset === -1
              const isRight = offset === 1

              let positionClass = 'pointer-events-none scale-75 opacity-0'
              if (isActive) {
                positionClass = 'z-20 translate-x-0 scale-100 opacity-100 shadow-xl'
              } else if (isLeft) {
                positionClass =
                  'z-10 -translate-x-[58%] scale-[0.82] cursor-pointer opacity-40 hover:opacity-65 lg:-translate-x-[68%]'
              } else if (isRight) {
                positionClass =
                  'z-10 translate-x-[58%] scale-[0.82] cursor-pointer opacity-40 hover:opacity-65 lg:translate-x-[68%]'
              }

              const imageUrl = getMediaUrl(item.image, '/api/media-preview/potrait-woman.jfif')

              return (
                <div
                  key={item.id || idx}
                  onClick={() => !isActive && setActiveIndex(idx)}
                  className={`absolute w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-6 text-left transition-all duration-500 ease-out sm:max-w-2xl sm:p-7 ${positionClass}`}
                >
                  <div className="flex flex-col-reverse items-center gap-6 sm:flex-row sm:items-stretch sm:gap-6">
                    {/* Kiri: Teks Quote */}
                    <div className="flex flex-1 flex-col justify-between gap-4">
                      <div className="relative">
                        <span
                          aria-hidden="true"
                          className={`block select-none font-serif text-7xl leading-[0.6] ${styles.quoteMark}`}
                        >
                          &ldquo;
                        </span>
                        <p
                          className={`mt-2 text-sm leading-relaxed sm:text-[15px] ${styles.heading}`}
                        >
                          {item.quote}
                        </p>
                      </div>

                      <div className="flex flex-col gap-0.5 border-t border-neutral-100 pt-3">
                        <p className={`text-sm font-bold ${styles.heading}`}>{item.name}</p>
                        <p className={`text-xs opacity-60 ${styles.heading}`}>{item.role}</p>
                      </div>
                    </div>

                    {/* Kanan: Gambar Melebihi Card (Overlapping) */}
                    <div className="relative -mt-12 w-full shrink-0 sm:my-0 sm:-mt-12 sm:-mb-12 sm:-mr-2 sm:w-44 md:w-60">
                      <div
                        className={`h-52 w-full overflow-hidden rounded-xl border-4 bg-neutral-100 shadow-lg sm:h-full ${styles.imageBorder}`}
                      >
                        <img
                          src={imageUrl}
                          alt={item.name}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Navigasi Arrow + Dots (hanya muncul jika lebih dari 1 item) */}
          {items.length > 1 && (
            <div className="mt-16 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition ${styles.navBtnHover}`}
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show testimonial from ${item.name}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? `w-6 ${styles.dotActive}`
                        : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition ${styles.navBtnHover}`}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
