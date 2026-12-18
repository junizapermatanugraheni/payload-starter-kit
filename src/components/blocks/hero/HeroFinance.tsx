import { MapPin, Play, Rocket } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getMediaUrl } from '@/lib/getMediaUrl'
import { type HeroProps } from './types'

export function HeroFinance({
  badgeText = 'Grow faster with Fusion',
  headline = 'Financial Tools Built for Rapid Growth',
  subheadline = 'Automate accounting, streamline reporting, scale operations for ambitious growing companies.',
  primaryCta,
  secondaryCta,
  portraitWoman,
  portraitMan,
}: HeroProps) {
  const womanSrc = getMediaUrl(portraitWoman, '/api/media-preview/potrait-woman.jfif')
  const manSrc = getMediaUrl(portraitMan, '/api/media-preview/portrait-man.jfif')

  return (
    <section className="relative overflow-hidden bg-forest lg:h-190 xl:h-auto">
      <div className="section-container h-full">
        <div className="grid h-full grid-cols-1 lg:grid-cols-12">
          {/* KOLOM KIRI */}
          <div className="flex flex-col justify-center pb-10 pt-14 sm:pb-12 sm:pt-16 md:pb-14 md:pt-20 lg:col-span-7 lg:py-0 lg:pr-12">
            {/* Badge + Sparkle */}
            {badgeText && (
              <div className="relative inline-flex w-fit items-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-peach px-3 py-1.5 text-[11px] font-medium text-forest-dark sm:px-3.5 sm:text-xs">
                  <Rocket className="h-3.5 w-3.5 shrink-0 fill-current" />
                  {badgeText}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="pointer-events-none absolute -right-4 -top-3.5 h-5 w-5 text-peach"
                >
                  <path
                    d="M6 16L9 7M12 18L18 11M14 21L21 19"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            )}

            {/* Konten Utama */}
            <div className="relative mt-5 flex flex-col sm:mt-6">
              <h1 className="max-w-lg text-balance text-[2.125rem] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl md:max-w-xl md:text-[3.5rem] lg:max-w-lg lg:text-[4rem]">
                {headline}
              </h1>

              {/* Panah Hand-Drawn */}
              <svg
                viewBox="0 0 120 90"
                fill="none"
                className="pointer-events-none absolute bottom-1 right-10 hidden h-20 w-28 text-white/85 lg:block xl:right-20"
              >
                <path
                  d="M12 82C14 55 32 40 48 42C60 44 63 58 53 60C43 62 41 44 55 31C68 18 88 14 106 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  d="M91 8L108 15L96 27"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {subheadline && (
                <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-white/65 sm:mt-6 sm:text-base md:max-w-lg lg:max-w-md">
                  {subheadline}
                </p>
              )}

              {/* Tombol CTA */}
              <div className="mt-7 flex flex-col items-stretch gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <Button
                  href={primaryCta?.href || '#book-call'}
                  variant="solid-light"
                  className="rounded-xl px-6 py-3 font-semibold sm:px-7"
                >
                  {primaryCta?.label || 'Get Started Now'}
                </Button>

                {secondaryCta?.label && (
                  <Button
                    href={secondaryCta.href || '#our-work'}
                    variant="ghost"
                    className="group gap-2.5 px-0 py-1 text-white hover:bg-transparent hover:text-peach sm:py-0"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 transition group-hover:border-peach group-hover:bg-white/10">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                    <span>{secondaryCta.label}</span>
                    {secondaryCta.duration && (
                      <span className="text-xs font-normal text-white/40">
                        {secondaryCta.duration}
                      </span>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: 2 Jalur + Gradient Fade */}
          <div className="relative grid h-115 grid-cols-2 overflow-hidden border-t border-dashed border-white/15 sm:h-145 md:mx-auto md:h-160 md:w-full md:max-w-2xl lg:col-span-5 lg:mx-0 lg:h-full lg:max-w-none lg:border-t-0">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-linear-to-b from-forest via-forest/70 to-transparent sm:h-24" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-linear-to-t from-forest via-forest/70 to-transparent sm:h-28" />

            {/* Jalur 1 */}
            <div className="-mt-6 flex h-full flex-col gap-3 border-x border-dashed border-white/15 px-2 sm:-mt-8 sm:gap-4 sm:px-4 lg:-mt-10">
              <div className="shrink-0 rounded-2xl bg-surface p-1 shadow-sm sm:p-1.5">
                <div className="rounded-xl bg-white p-3 text-neutral-900 sm:p-4">
                  <p className="text-base font-bold tracking-tight sm:text-xl">$6200.42</p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-forest px-2 py-0.5 text-[9px] font-medium text-emerald-300 sm:text-[10px]">
                    ↗ +72.61%
                  </span>
                  <div className="mt-2.5 h-10 w-full sm:mt-3 sm:h-14">
                    <svg viewBox="0 0 160 52" className="h-full w-full overflow-visible">
                      <path
                        fill="none"
                        stroke="#1a2e26"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2,46 C10,38 18,44 26,41 C34,38 40,34 48,37 C56,40 64,43 74,36 C82,30 88,24 96,26 C104,28 110,20 118,22 C126,24 134,12 142,10 C148,9 154,6 158,2"
                      />
                    </svg>
                  </div>
                  <p className="mt-1 text-[9px] text-neutral-400 sm:text-[10px]">
                    <span className="font-semibold text-neutral-700">-8.9%</span> last month
                  </p>
                </div>
              </div>

              <div className="h-44 shrink-0 overflow-hidden rounded-2xl bg-[#b4646f] sm:h-60 md:h-68 lg:h-62.5 xl:h-70">
                <img
                  src={womanSrc}
                  alt="Customer story portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="shrink-0 rounded-2xl bg-surface p-1 shadow-sm sm:p-1.5">
                <div className="rounded-xl bg-white p-3 text-neutral-900 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2">
                    <span className="text-[11px] font-medium text-neutral-700 sm:text-xs">
                      Monthly Rate
                    </span>
                    <span className="rounded-md border border-neutral-200 px-1.5 py-0.5 text-[9px] font-medium text-neutral-500 sm:px-2 sm:text-[10px]">
                      Full stats
                    </span>
                  </div>
                  <p className="mt-1.5 text-xl font-bold tracking-tight text-neutral-950 sm:mt-2 sm:text-2xl">
                    $12.432
                  </p>
                  <p className="text-[9px] text-neutral-400 sm:text-[10px]">10-17 Sep 2025</p>
                  <div className="mt-3 flex h-14 items-end gap-1.5 sm:mt-4 sm:h-20 sm:gap-2">
                    <span className="h-7 flex-1 rounded-t-md bg-linear-to-b from-[#2b3d35] to-neutral-200/30 sm:h-9" />
                    <span className="h-12 flex-1 rounded-t-md bg-linear-to-b from-forest to-neutral-200/30 sm:h-16" />
                    <span className="h-10 flex-1 rounded-t-md bg-linear-to-b from-[#2b3d35] to-neutral-200/30 sm:h-14" />
                    <span className="h-5 flex-1 rounded-t-md bg-linear-to-b from-[#2b3d35] to-neutral-200/30 sm:h-7" />
                    <span className="h-9 flex-1 rounded-t-md bg-linear-to-b from-forest to-neutral-200/30 sm:h-12" />
                  </div>
                </div>
              </div>
            </div>

            {/* Jalur 2 */}
            <div className="-mt-14 flex h-full flex-col gap-3 border-r border-dashed border-white/15 px-2 sm:-mt-20 sm:gap-4 sm:px-4 lg:-mt-24">
              <div className="shrink-0 rounded-2xl bg-surface p-1 shadow-sm sm:p-1.5">
                <div className="rounded-xl bg-white p-3 text-neutral-900 sm:p-4">
                  <p className="text-[11px] font-semibold text-neutral-800 sm:text-xs">
                    Finance · 14m ago
                  </p>
                  <p className="mt-1 text-[10px] text-neutral-500 sm:text-[11px]">
                    Quarterly ledger synced
                  </p>
                  <div className="mt-2.5 h-8 rounded-lg bg-neutral-100 sm:mt-3 sm:h-10" />
                </div>
              </div>

              <div className="h-44 shrink-0 overflow-hidden rounded-2xl bg-[#c9cdd0] sm:h-60 md:h-68 lg:h-62.5 xl:h-70">
                <img
                  src={manSrc}
                  alt="Team member portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="shrink-0 rounded-2xl bg-surface p-1 shadow-sm sm:p-1.5">
                <div className="rounded-xl bg-white p-3 text-neutral-900 sm:p-4">
                  <p className="text-xl font-bold tracking-tight text-neutral-950 sm:text-[1.75rem]">
                    48%
                    <sup className="ml-0.5 text-xs font-semibold text-neutral-700 sm:text-sm">↑</sup>
                  </p>
                  <p className="mt-1 text-[10px] leading-snug text-neutral-600 sm:text-[11px]">
                    Increase in
                    <br />
                    Communication
                  </p>
                  <div className="mt-3.5 flex items-center justify-between gap-0.5 overflow-hidden sm:mt-5">
                    {Array.from({ length: 28 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-5 w-0.5 rounded-full sm:h-6 ${
                          idx < 19 ? 'bg-forest' : 'bg-neutral-200'
                        } ${idx >= 20 ? 'hidden sm:block' : ''}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="shrink-0 rounded-2xl bg-surface p-1 shadow-sm sm:p-1.5">
                <div className="space-y-2.5 rounded-xl bg-white p-3 text-neutral-900 sm:space-y-3 sm:p-4">
                  <MapPin className="h-4 w-4 fill-forest text-white sm:h-5 sm:w-5" />
                  <div className="space-y-2 pl-0.5 text-[11px] font-medium text-neutral-600 sm:space-y-2.5 sm:pl-1 sm:text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-neutral-400 sm:text-[10px]">➤</span>
                      <span>Profile</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-neutral-400 sm:text-[10px]">▶</span>
                      <span>Reports</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}