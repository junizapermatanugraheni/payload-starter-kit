'use client'

import { ArrowRight } from 'lucide-react'
import React from 'react'

type MediaField = { url?: string | null; alt?: string | null } | string | number | null | undefined

export type CtaVariant = 'centered' | 'split-overlap'
export type CtaTheme = 'forest' | 'navy' | 'wood' | 'neutral'

export type CtaBannerBlockData = {
  id?: string | null
  blockType: 'ctaBanner'
  layoutVariant?: CtaVariant | null
  appearance?: {
    theme?: CtaTheme | null
  } | null
  eyebrow?: string | null
  headline: string
  subheadline?: string | null
  primaryCtaLabel?: string | null
  primaryCtaUrl?: string | null
  secondaryCtaLabel?: string | null
  secondaryCtaUrl?: string | null
  note?: string | null
  image?: MediaField
}

function getMediaUrl(media: MediaField, fallback: string) {
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media !== null && media.url) return media.url
  return fallback
}

const THEME_STYLES: Record<
  CtaTheme,
  {
    bg: string
    accentText: string
    dotBg: string
    imageBg: string
    primaryBtn: string
    outlineBtn: string
    blobBg: string
  }
> = {
  forest: {
    bg: 'bg-[#1a2e26]',
    accentText: 'text-[#F3C7AA]',
    dotBg: 'bg-[#F3C7AA]/80',
    imageBg: 'bg-[#c9d6d0]',
    primaryBtn: 'bg-white text-[#1a2e26] hover:bg-neutral-100',
    outlineBtn: 'border-[#F3C7AA]/60 text-[#F3C7AA] hover:bg-[#F3C7AA]/15 hover:text-white',
    blobBg: 'bg-[#F3C7AA]/10',
  },
  navy: {
    bg: 'bg-[#16273B]',
    accentText: 'text-[#E58A7E]',
    dotBg: 'bg-[#E58A7E]/80',
    imageBg: 'bg-[#8CC5D2]',
    primaryBtn: 'bg-white text-[#16273B] hover:bg-slate-100',
    outlineBtn:
      'border-[#4B7BA3] text-[#7CB5E0] hover:border-[#7CB5E0] hover:bg-[#4B7BA3]/15 hover:text-white',
    blobBg: 'bg-[#8CC5D2]/10',
  },
  wood: {
    bg: 'bg-[#2C1E14]',
    accentText: 'text-[#E6B88A]',
    dotBg: 'bg-[#E6B88A]/80',
    imageBg: 'bg-[#D6C3B0]',
    primaryBtn: 'bg-white text-[#2C1E14] hover:bg-neutral-100',
    outlineBtn: 'border-[#E6B88A]/60 text-[#E6B88A] hover:bg-[#E6B88A]/15 hover:text-white',
    blobBg: 'bg-[#E6B88A]/10',
  },
  neutral: {
    bg: 'bg-neutral-950',
    accentText: 'text-orange-400',
    dotBg: 'bg-orange-400/80',
    imageBg: 'bg-orange-100',
    primaryBtn: 'bg-white text-neutral-950 hover:bg-neutral-200',
    outlineBtn:
      'border-orange-400/60 text-orange-300 hover:border-orange-400 hover:bg-orange-400/15 hover:text-white',
    blobBg: 'bg-orange-500/10',
  },
}

export const CtaBanner: React.FC<{ block?: CtaBannerBlockData }> = ({ block }) => {
  const layoutVariant = block?.layoutVariant || 'centered'
  const themeKey: CtaTheme = block?.appearance?.theme || 'forest'
  const theme = THEME_STYLES[themeKey] || THEME_STYLES.forest

  const eyebrow = block?.eyebrow || 'Start Your Project'
  const headline = block?.headline || 'Ready to Transform Your Space?'
  const subheadline =
    block?.subheadline ||
    'Book a complimentary 30-minute design consultation to discuss your vision, timeline, and budget with our interior specialists.'
  const primaryLabel = block?.primaryCtaLabel || 'Schedule a Free Consultation'
  const primaryUrl = block?.primaryCtaUrl || '#consultation'
  const secondaryLabel = block?.secondaryCtaLabel || 'View Portfolio'
  const secondaryUrl = block?.secondaryCtaUrl || '#portfolio'
  const note = block?.note || 'No commitment required • 3D concept available'
  const imageUrl = getMediaUrl(block?.image, '/api/media-preview/potrait-woman.jfif')

  // TAMPILAN 1: Centered Banner
  if (layoutVariant === 'centered') {
    return (
      <section className="mx-5 my-12 bg-white">
        <div
          className={`relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 md:py-20 ${theme.bg}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/5 blur-2xl"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full blur-2xl ${theme.blobBg}`}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            {eyebrow && (
              <span className="inline-flex items-center rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-medium text-white/90">
                {eyebrow}
              </span>
            )}

            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {headline}
            </h2>

            {subheadline && (
              <p className="mt-4 text-pretty text-sm leading-relaxed text-white/75 sm:text-base">
                {subheadline}
              </p>
            )}

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href={primaryUrl}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition sm:w-auto ${theme.primaryBtn}`}
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              {secondaryLabel && (
                <a
                  href={secondaryUrl}
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition hover:border-white/60 hover:bg-white/10 sm:w-auto"
                >
                  {secondaryLabel}
                </a>
              )}
            </div>

            {note && <p className="mt-6 text-xs text-white/50">{note}</p>}
          </div>
        </div>
      </section>
    )
  }

  // TAMPILAN 2: Split Overlapping Image
  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[24px_24px] opacity-35"
      />

      <div className="relative mx-auto max-w-7xl">
        <div
          className={`relative rounded-3xl px-6 py-12 shadow-xl sm:px-10 md:px-14 md:py-16 lg:pl-10 lg:pr-16 ${theme.bg}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-6 z-20 hidden grid-cols-5 gap-3 sm:grid"
          >
            {Array.from({ length: 25 }).map((_, idx) => (
              <span key={idx} className={`h-1.5 w-1.5 rounded-full ${theme.dotBg}`} />
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="relative z-10 flex justify-center lg:col-span-5 lg:justify-start">
              <div
                className={`relative w-full max-w-sm overflow-hidden lg:rounded-tl-3xl lg:rounded-tr-[4.5rem] lg:rounded-br-[4.5rem] lg:rounded-bl-3xl rounded-xl shadow-lg lg:-my-24 lg:h-115 lg:max-w-none ${theme.imageBg}`}
              >
                <img
                  src={imageUrl}
                  alt={headline}
                  className="h-85 w-full object-cover object-top lg:h-full"
                />
              </div>
            </div>

            <div className="relative z-10 text-center lg:col-span-7 lg:pl-6 lg:text-left">
              {eyebrow && (
                <p className={`text-2xl font-bold tracking-tight sm:text-3xl ${theme.accentText}`}>
                  {eyebrow}
                </p>
              )}

              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {headline}
              </h2>

              {subheadline && (
                <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base lg:mx-0">
                  {subheadline}
                </p>
              )}

              <div className="mt-8">
                <a
                  href={primaryUrl}
                  className={`inline-flex items-center justify-center rounded-lg border bg-transparent px-7 py-3 text-sm font-medium transition ${theme.outlineBtn}`}
                >
                  {primaryLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
