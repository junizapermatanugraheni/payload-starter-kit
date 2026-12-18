import { Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getMediaUrl } from '@/lib/getMediaUrl'
import { type HeroProps } from './types'

const DEFAULT_STATS = [
  { value: '100%', label: 'Designed By You' },
  { value: '12+', label: 'Years of Craft' },
  { value: '250+', label: 'Spaces Transformed' },
]

export function HeroProduct({
  badgeText = 'Find Your Dream Space',
  headline = 'Designing Spaces That Feel Like Home.',
  subheadline = 'Functional interior design and thoughtful spatial planning tailored to your lifestyle — from initial 3D concepts to final installation.',
  primaryCta,
  backgroundImage,
  stats,
}: HeroProps) {
  const bgUrl = getMediaUrl(backgroundImage, '/api/media-preview/living_room.jpg')
  const statItems = stats && stats.length > 0 ? stats : DEFAULT_STATS

  return (
    <section className="m-5 bg-white">
      <div
        className="relative min-h-105 overflow-hidden rounded-3xl bg-forest bg-cover bg-center bg-no-repeat md:min-h-135"
        style={{ backgroundImage: `url('${bgUrl}')` }}
      >
        <div className="pointer-events-none absolute inset-0 bg-black/40" />

        <div className="relative z-10 p-8 pb-28 md:p-12">
          {badgeText && (
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-wood p-2">
                <Search className="text-white" size={15} />
              </span>
              <span className="rounded-lg bg-[#f8f8f8] px-3 py-2 text-xs font-semibold text-neutral-900">
                {badgeText}
              </span>
            </div>
          )}

          <h1 className="mt-6 max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          {subheadline && (
            <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-white/80 sm:text-base">
              {subheadline}
            </p>
          )}

          {/* Stats 3 Kolom */}
          <div className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-white/25">
            {statItems.map((item, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  idx === 0
                    ? 'pr-4 sm:pr-6'
                    : idx === statItems.length - 1
                      ? 'pl-4 sm:pl-6'
                      : 'px-4 sm:px-6'
                }`}
              >
                <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-white/75 sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AREA CUTOUT + BUTTON POJOK KIRI BAWAH */}
        <div className="absolute bottom-0 left-0 z-20 rounded-tr-3xl bg-white pr-4 pt-4">
          <svg
            className="pointer-events-none absolute -top-6 left-0 h-6 w-6 text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M0 0v24h24C10.745 24 0 13.255 0 0z" />
          </svg>
          <svg
            className="pointer-events-none absolute -right-6 bottom-0 h-6 w-6 text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M0 0v24h24C10.745 24 0 13.255 0 0z" />
          </svg>

          <Button
            href={primaryCta?.href || '#consultation'}
            variant="solid"
            className="bg-[#1a1a1a] px-8 py-4 hover:bg-wood"
          >
            {primaryCta?.label || 'Schedule a Free Consultation'}
          </Button>
        </div>
      </div>
    </section>
  )
}
