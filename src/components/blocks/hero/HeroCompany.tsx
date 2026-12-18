import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getMediaUrl } from '@/lib/getMediaUrl'
import { type HeroProps } from './types'

export function HeroCompany({
  badgeText = 'Home and Innovative Eco-Driven Companies',
  headline = 'Innovation That Breathes.',
  subheadline = 'Sustainable residential solutions and eco-driven engineering designed to scale efficiency for modern enterprises.',
  primaryCta,
  backgroundImage,
  employeeCard,
  customerCard,
  savingsCard,
}: HeroProps) {
  const bgUrl = getMediaUrl(backgroundImage, '/api/media-preview/industrial.jpg')
  const employeeImg = getMediaUrl(employeeCard?.image, '/api/media-preview/download.jfif')
  const customerImg = getMediaUrl(customerCard?.image, '/api/media-preview/customer.jfif')

  return (
    <section
      className="relative overflow-hidden bg-forest bg-cover bg-center bg-no-repeat py-16 md:py-24"
      style={{ backgroundImage: `url('${bgUrl}')` }}
    >
      <div className="pointer-events-none absolute inset-0 bg-black/30" />

      <div className="section-container relative z-10 h-full">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* KOLOM KIRI */}
          <div className="flex flex-col justify-center pb-4 pt-16 lg:col-span-7 lg:py-24 lg:pr-8">
            {badgeText && (
              <div className="inline-flex w-fit items-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/60 px-3 py-1.5 text-[11px] font-medium text-white sm:px-3.5 sm:text-xs">
                  {badgeText}
                </span>
              </div>
            )}

            <div className="relative mt-5 flex flex-col sm:mt-6">
              <h1 className="text-balance text-[2.125rem] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem]">
                {headline}
              </h1>

              {subheadline && (
                <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-base">
                  {subheadline}
                </p>
              )}

              <div className="mt-7 flex flex-col items-stretch gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <Button
                  href={primaryCta?.href || '#book-call'}
                  variant="solid-light"
                  className="w-fit py-2 pl-6 pr-2 font-semibold"
                >
                  <span>{primaryCta?.label || 'Get Your Free Energy Audit'}</span>
                  <span className="ml-2 rounded-full bg-gray-950 p-2 text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN */}
          <div className="flex flex-col justify-end gap-4 pb-16 lg:col-span-5 lg:py-24">
            {/* Card Utama */}
            <div className="flex flex-row items-center gap-4 rounded-2xl bg-white p-4 shadow-lg">
              <img
                src={employeeImg}
                alt="Team highlight"
                className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
              />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-wider text-emerald-700">
                  {employeeCard?.label || 'Our People'}
                </span>
                <span className="text-xl font-bold text-gray-900 sm:text-2xl">
                  {employeeCard?.value || '300+ Employees'}
                </span>
                <span className="text-sm leading-snug text-neutral-600">
                  {employeeCard?.description ||
                    'Residential Solutions & Industry-Leading Eco-Driven Enterprises'}
                </span>
              </div>
            </div>

            {/* Baris Bawah: 2 Card */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <img
                    src={customerImg}
                    alt="Happy customer"
                    className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-emerald-100"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-neutral-500">
                      {customerCard?.label || 'Happy Customers'}
                    </span>
                    <span className="text-lg font-bold text-gray-900">
                      {customerCard?.value || '1,240+'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-neutral-100 pt-2.5 text-xs">
                  <span className="text-neutral-500">Satisfaction</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                    {customerCard?.rating || '★ 4.9 / 5'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 shadow-lg">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-neutral-500">
                      {savingsCard?.label || 'Avg. Savings'}
                    </span>
                    <span className="text-xl font-bold tracking-tight text-gray-900">
                      {savingsCard?.value || '$43.88K'}
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    {savingsCard?.trend || '+38% ↑'}
                  </span>
                </div>

                <div className="flex h-12 items-end gap-1.5 pt-1">
                  <span className="h-[35%] flex-1 rounded-t-sm bg-neutral-200" />
                  <span className="h-[55%] flex-1 rounded-t-sm bg-neutral-200" />
                  <span className="h-[45%] flex-1 rounded-t-sm bg-neutral-300" />
                  <span className="h-[75%] flex-1 rounded-t-sm bg-emerald-700/75" />
                  <span className="h-[60%] flex-1 rounded-t-sm bg-neutral-300" />
                  <span className="h-full flex-1 rounded-t-sm bg-forest" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
