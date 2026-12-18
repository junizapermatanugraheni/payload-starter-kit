import { Button } from '@/components/ui/Button'
import { getMediaUrl } from '@/lib/getMediaUrl'
import { type HeroProps } from './types'

const DEFAULT_LOGOS = [
  '/api/media-preview/logoipsum-428.png',
  '/api/media-preview/logoipsum-430.png',
  '/api/media-preview/logoipsum-432.png',
  '/api/media-preview/logoipsum-435.png',
  '/api/media-preview/logoipsum-437.png',
]

export function HeroSales({
  badgeText = 'Grow your Business',
  headline = 'Digital Marketing That Drives Real Growth',
  subheadline = 'We help ambitious brands attract more customers, boost sales, and scale faster with performance focused digital strategies.',
  primaryCta,
  secondaryCta,
  leftMedia,
  rightMedia,
  trustedTitle = '500+ Trusted Companies',
  clientLogos,
}: HeroProps) {
  const leftSrc = getMediaUrl(leftMedia, '/api/media-preview/megaphone-3d.png')
  const rightSrc = getMediaUrl(rightMedia, '/api/media-preview/idea-3d.png')

  const logos =
    clientLogos && clientLogos.length > 0
      ? clientLogos.map((item, idx) => ({
          src: getMediaUrl(item.logo),
          alt: item.alt || `Trusted company logo ${idx + 1}`,
        }))
      : DEFAULT_LOGOS.map((src, idx) => ({ src, alt: `Trusted company logo ${idx + 1}` }))

  return (
    <section className="relative overflow-x-clip bg-cream py-16 md:py-24">
      {/* Grid halus samar di bagian bawah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-size-[36px_36px] mask-[linear-gradient(to_top,black_30%,transparent_100%)]"
      />

      {/* Dekorasi 3D Kiri */}
      {leftSrc && (
        <img
          src={leftSrc}
          alt="3D illustration left"
          className="pointer-events-none absolute -left-8 top-1/2 hidden w-36 -translate-y-1/4 -rotate-12 select-none drop-shadow-xl sm:block md:left-4 md:w-48 lg:left-48 lg:w-56"
        />
      )}

      {/* Dekorasi 3D Kanan */}
      {rightSrc && (
        <img
          src={rightSrc}
          alt="3D illustration right"
          className="pointer-events-none absolute -right-8 top-1/2 hidden w-36 -translate-y-1/4 -rotate-12 select-none drop-shadow-xl sm:block md:right-4 md:w-48 lg:right-48 lg:w-56"
        />
      )}

      <div className="section-container relative z-10">
        {/* Eyebrow + Garis Gradasi */}
        {badgeText && (
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-12 bg-linear-to-r from-transparent to-orange-400/80 sm:w-20" />
            <span className="text-xs font-medium tracking-wide text-neutral-800 sm:text-sm">
              {badgeText}
            </span>
            <span className="h-px w-12 bg-linear-to-l from-transparent to-orange-400/80 sm:w-20" />
          </div>
        )}

        {/* Konten Utama */}
        <div className="mt-5 flex flex-col items-center text-center">
          <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-neutral-950 sm:text-5xl lg:text-[3.75rem]">
            {headline}
          </h1>

          {subheadline && (
            <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
              {subheadline}
            </p>
          )}

          {/* Tombol CTA */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Button href={primaryCta?.href || '#book-call'} variant="solid">
              {primaryCta?.label || 'Book A Call'}
            </Button>

            {secondaryCta?.label && (
              <Button href={secondaryCta.href || '#our-work'} variant="outline-soft">
                {secondaryCta.label}
              </Button>
            )}
          </div>

          {/* Fallback gambar di mobile (sudah diperbaiki agar tampil) */}
          {leftSrc && (
            <div className="mt-8 flex items-center justify-center gap-6 sm:hidden">
              <img
                src={leftSrc}
                alt="3D illustration"
                className="w-28 -rotate-6 select-none object-contain drop-shadow-lg"
              />
            </div>
          )}
        </div>

        {/* Logo Client */}
        <div className="mt-14 flex flex-col items-center gap-5 text-center sm:mt-20 sm:gap-6">
          {trustedTitle && (
            <p className="text-sm font-medium tracking-wide text-muted sm:text-base">
              {trustedTitle}
            </p>
          )}

          <div className="flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-5 px-4 sm:gap-x-10 md:gap-x-12">
            {logos.map((logo, idx) => (
              <img
                key={idx}
                src={logo.src}
                alt={logo.alt}
                className="h-6 w-auto object-contain opacity-60 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0 sm:h-7 md:max-w-30 lg:max-w-50"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
