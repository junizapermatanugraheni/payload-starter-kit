import {
  ArrowRight,
  ArrowRightCircle,
  DivideIcon,
  MapPin,
  Play,
  Rocket,
  Search,
  Trowel,
} from 'lucide-react'
import React from 'react'

export type HeroPreset =
  'sales-growth' | 'finance-analytics' | 'company-profile' | 'product-showcase'

export type HeroBlockData = {
  id?: string | null
  blockType: 'hero'
  designPreset: HeroPreset
  eyebrow?: string | null
  headline: string
  subheadline?: string | null
  media?:
    | {
        url?: string | null
        alt?: string | null
      }
    | string
    | null
  ctaLabel?: string | null
  ctaUrl?: string | null
}

function getMediaData(media: HeroBlockData['media'], fallbackAlt: string) {
  if (!media || typeof media === 'string') {
    return { url: null, alt: fallbackAlt }
  }
  return {
    url: media.url || null,
    alt: media.alt || fallbackAlt,
  }
}

const LEFT_MEDIA = '/api/media-preview/megaphone.png'
const RIGHT_MEDIA = '/api/media-preview/business-idea.png'

export const HeroSection: React.FC<{ block: HeroBlockData }> = ({ block }) => {
  const {
    designPreset = 'sales-growth',
    eyebrow,
    headline,
    subheadline,
    media,
    ctaLabel,
    ctaUrl,
  } = block

  const { url: imageUrl, alt: imageAlt } = getMediaData(media, headline)

  // PRESET 01: Sales Growth
  if (designPreset === 'sales-growth') {
    return (
      <section className="relative overflow-x-clip bg-[#FAF8F5] py-16 md:py-24">
        {/* Grid halus samar di bagian bawah sesuai referensi */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-size-[36px_36px] mask-[linear-gradient(to_top,black_30%,transparent_100%)]"
        />

        {/* Dekorasi 3D Kiri (Megaphone) */}
        <img
          src={LEFT_MEDIA}
          alt="3D Megaphone"
          className="pointer-events-none hidden sm:block absolute -left-8 md:left-4 lg:left-48 top-1/2 -translate-y-1/4 w-36 md:w-48 lg:w-56 -rotate-12 select-none drop-shadow-xl"
        />

        {/* Dekorasi 3D Kanan (Bunga Oranye 3D) */}
        <img
          src={RIGHT_MEDIA}
          alt="Business Idea"
          className="pointer-events-none hidden sm:block absolute -right-8 md:right-4 lg:right-48 top-1/2 -translate-y-1/4 w-36 md:w-48 lg:w-56 -rotate-12 select-none drop-shadow-xl"
        />

        <div className="hero-container relative z-10">
          {/* Eyebrow + Garis Gradasi Kiri & Kanan */}
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-12 sm:w-20 bg-linear-to-r from-transparent to-orange-400/80" />
            <span className="text-xs sm:text-sm font-medium tracking-wide text-neutral-800">
              Grow your Business
            </span>
            <span className="h-px w-12 sm:w-20 bg-linear-to-l from-transparent to-orange-400/80" />
          </div>

          {/* Konten Utama di Tengah */}
          <div className="mt-5 flex flex-col items-center text-center">
            <h1 className="max-w-3xl text-balance text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.03em] leading-[1.08] text-neutral-950">
              Digital Marketing That Drives Real Growth
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-neutral-500">
              We help ambitious brands attract more customers, boost sales, and scale faster with
              performance focused digital strategies.
            </p>

            {/* Tombol CTA */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href="#book-call"
                className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800"
              >
                Book A Call
              </a>

              <a
                href="#our-work"
                className="inline-flex items-center justify-center rounded-full border border-orange-200/80 bg-linear-to-r from-orange-50/90 via-white to-orange-50/70 px-6 py-2.5 text-sm font-medium text-neutral-800 shadow-xs transition hover:border-orange-300 hover:bg-orange-50"
              >
                See Our Work
              </a>
            </div>

            {/* Fallback gambar di mobile agar tetap tampil rapi saat dekorasi samping disembunyikan */}
            <div className="mt-8 flex items-center justify-center gap-6 sm:hidden">
              <img
                src={LEFT_MEDIA}
                alt="3D Megaphone"
                className="pointer-events-none hidden sm:block absolute -left-8 md:left-4 lg:left-10 top-1/2 -translate-y-1/4 w-36 md:w-48 lg:w-56 -rotate-12 select-none drop-shadow-xl"
              />
            </div>
          </div>

          {/* Logo Client */}
          <div className="mt-14 sm:mt-20 flex flex-col items-center text-center gap-5 sm:gap-6">
            <p className="text-sm sm:text-base font-medium tracking-wide text-muted">
              500+ Trusted Companies
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-10 md:gap-x-12 max-w-6xl px-4">
              <img
                src="/api/media-preview/logoipsum-428.png"
                alt="Trusted company logo 428"
                className="h-6 sm:h-7 w-auto md:max-w-30 lg:max-w-50 object-contain grayscale opacity-60 transition duration-200 hover:grayscale-0 hover:opacity-100"
              />
              <img
                src="/api/media-preview/logoipsum-430.png"
                alt="Trusted company logo 430"
                className="h-6 sm:h-7 w-auto md:max-w-30 lg:max-w-50 object-contain grayscale opacity-60 transition duration-200 hover:grayscale-0 hover:opacity-100"
              />
              <img
                src="/api/media-preview/logoipsum-432.png"
                alt="Trusted company logo 432"
                className="h-6 sm:h-7 w-auto md:max-w-30 lg:max-w-50 object-contain grayscale opacity-60 transition duration-200 hover:grayscale-0 hover:opacity-100"
              />
              <img
                src="/api/media-preview/logoipsum-435.png"
                alt="Trusted company logo 435"
                className="h-6 sm:h-7 w-auto md:max-w-30 lg:max-w-50 object-contain grayscale opacity-60 transition duration-200 hover:grayscale-0 hover:opacity-100"
              />
              <img
                src="/api/media-preview/logoipsum-437.png"
                alt="Trusted company logo 437"
                className="h-6 sm:h-7 w-auto md:max-w-30 lg:max-w-50 object-contain grayscale opacity-60 transition duration-200 hover:grayscale-0 hover:opacity-100"
              />
              {/* <img
                src="/api/media-preview/logoipsum-440.png"
                alt="Trusted company logo 440"
                className="h-6 sm:h-7 w-auto max-w-50 object-contain grayscale opacity-60 transition duration-200 hover:grayscale-0 hover:opacity-100"
              /> */}
              {/* <img
                src="/api/media-preview/logoipsum-443.png"
                alt="Trusted company logo 443"
                className="h-6 sm:h-7 w-auto max-w-30 object-contain grayscale opacity-60 transition duration-200 hover:grayscale-0 hover:opacity-100"
              /> */}
            </div>
          </div>
        </div>
      </section>
    )
  }

  // PRESET 02: Finance Analytics
  if (designPreset === 'finance-analytics') {
    return (
      <section className="relative overflow-hidden bg-[#1a2e26] lg:h-190 xl:h-auto">
        <div className="mx-auto h-full w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid h-full grid-cols-1 lg:grid-cols-12">
            {/* KOLOM KIRI */}
            <div className="flex flex-col justify-center pt-14 pb-10 sm:pt-16 sm:pb-12 md:pt-20 md:pb-14 lg:col-span-7 lg:py-0 lg:pr-12">
              {/* Badge + Aksen Sparkle */}
              <div className="relative inline-flex w-fit items-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F3C7AA] px-3 py-1.5 text-[11px] font-medium text-[#162822] sm:px-3.5 sm:text-xs">
                  <Rocket className="h-3.5 w-3.5 shrink-0 fill-current" />
                  Grow faster with Fusion
                </span>

                {/* Hand-drawn sparkle di pojok kanan atas badge */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="pointer-events-none absolute -right-4 -top-3.5 h-5 w-5 text-[#F3C7AA]"
                >
                  <path
                    d="M6 16L9 7M12 18L18 11M14 21L21 19"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Konten Utama */}
              <div className="relative mt-5 flex flex-col sm:mt-6">
                <h1 className="max-w-lg text-balance text-[2.125rem] font-medium tracking-[-0.03em] leading-[1.08] text-white sm:text-5xl md:max-w-xl md:text-[3.5rem] lg:max-w-lg lg:text-[4rem]">
                  Financial Tools Built for Rapid Growth
                </h1>

                {/* Panah Melingkar Hand-Drawn di sebelah kanan teks */}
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

                <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-white/65 sm:mt-6 sm:text-base md:max-w-lg lg:max-w-md">
                  Automate accounting, streamline reporting, scale operations for ambitious growing
                  companies.
                </p>

                {/* Tombol CTA */}
                <div className="mt-7 flex flex-col items-stretch gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                  <a
                    href="#book-call"
                    className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#162822] shadow-sm transition hover:bg-neutral-100 sm:px-7"
                  >
                    Get Started Now
                  </a>

                  <a
                    href="#our-work"
                    className="group inline-flex items-center justify-center gap-2.5 py-1 text-sm font-medium text-white transition hover:text-[#F3C7AA] sm:justify-start sm:py-0"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 transition group-hover:border-[#F3C7AA] group-hover:bg-white/10">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                    <span>Watch demo</span>
                    <span className="text-xs font-normal text-white/40">2 min</span>
                  </a>
                </div>
              </div>
            </div>

            {/* KOLOM KANAN: 2 Jalur + 3 Garis Putus-Putus + Gradient Fade Atas Bawah */}
            <div className="relative grid h-115 grid-cols-2 overflow-hidden border-t border-dashed border-white/15 sm:h-145 md:mx-auto md:h-160 md:w-full md:max-w-2xl lg:col-span-5 lg:mx-0 lg:h-full lg:max-w-none lg:border-t-0">
              {/* Overlay Fade Atas & Bawah supaya kartu terpotong nge-blend halus */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-linear-to-b from-[#1a2e26] via-[#1a2e26]/70 to-transparent sm:h-24" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-linear-to-t from-[#1a2e26] via-[#1a2e26]/70 to-transparent sm:h-28" />

              {/* Jalur 1 (Tengah) */}
              <div className="-mt-6 flex h-full flex-col gap-3 border-x border-dashed border-white/15 px-2 sm:-mt-8 sm:gap-4 sm:px-4 lg:-mt-10">
                {/* Kartu Atas: $6200.42 */}
                <div className="shrink-0 rounded-2xl bg-[#f2f4f3] p-1 shadow-sm sm:p-1.5">
                  <div className="rounded-xl bg-white p-3 text-neutral-900 sm:p-4">
                    <p className="text-base font-bold tracking-tight text-neutral-900 sm:text-xl">
                      $6200.42
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#1a2e26] px-2 py-0.5 text-[9px] font-medium text-emerald-300 sm:text-[10px]">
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

                {/* Foto Portrait Wanita */}
                <div className="h-44 shrink-0 overflow-hidden rounded-2xl bg-[#b4646f] sm:h-60 md:h-68 lg:h-62.5 xl:h-70">
                  <img
                    src="/api/media-preview/potrait-woman.jfif"
                    alt="Customer story portrait"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Kartu Bawah: Monthly Rate */}
                <div className="shrink-0 rounded-2xl bg-[#f2f4f3] p-1 shadow-sm sm:p-1.5">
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

                    {/* Bar Chart Gradasi */}
                    <div className="mt-3 flex h-14 items-end gap-1.5 sm:mt-4 sm:h-20 sm:gap-2">
                      <span className="h-7 flex-1 rounded-t-md bg-linear-to-b from-[#2b3d35] to-neutral-200/30 sm:h-9" />
                      <span className="h-12 flex-1 rounded-t-md bg-linear-to-b from-[#1a2e26] to-neutral-200/30 sm:h-16" />
                      <span className="h-10 flex-1 rounded-t-md bg-linear-to-b from-[#2b3d35] to-neutral-200/30 sm:h-14" />
                      <span className="h-5 flex-1 rounded-t-md bg-linear-to-b from-[#2b3d35] to-neutral-200/30 sm:h-7" />
                      <span className="h-9 flex-1 rounded-t-md bg-linear-to-b from-[#1a2e26] to-neutral-200/30 sm:h-12" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Jalur 2 (Paling Kanan) */}
              <div className="-mt-14 flex h-full flex-col gap-3 border-r border-dashed border-white/15 px-2 sm:-mt-20 sm:gap-4 sm:px-4 lg:-mt-24">
                {/* Kartu Atas yang cuma nongol sedikit */}
                <div className="shrink-0 rounded-2xl bg-[#f2f4f3] p-1 shadow-sm sm:p-1.5">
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

                {/* Foto Portrait Pria */}
                <div className="h-44 shrink-0 overflow-hidden rounded-2xl bg-[#c9cdd0] sm:h-60 md:h-68 lg:h-62.5 xl:h-70">
                  <img
                    src="/api/media-preview/portrait-man.jfif"
                    alt="Team member portrait"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Kartu 48% Increase in Communication */}
                <div className="shrink-0 rounded-2xl bg-[#f2f4f3] p-1 shadow-sm sm:p-1.5">
                  <div className="rounded-xl bg-white p-3 text-neutral-900 sm:p-4">
                    <p className="text-xl font-bold tracking-tight text-neutral-950 sm:text-[1.75rem]">
                      48%
                      <sup className="ml-0.5 text-xs font-semibold text-neutral-700 sm:text-sm">
                        ↑
                      </sup>
                    </p>
                    <p className="mt-1 text-[10px] leading-snug text-neutral-600 sm:text-[11px]">
                      Increase in
                      <br />
                      Communication
                    </p>

                    {/* Barcode Progress Indicator */}
                    <div className="mt-3.5 flex items-center justify-between gap-0.5 overflow-hidden sm:mt-5">
                      {Array.from({ length: 28 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-5 w-0.5 rounded-full sm:h-6 ${
                            idx < 19 ? 'bg-[#1a2e26]' : 'bg-neutral-200'
                          } ${idx >= 20 ? 'hidden sm:block' : ''}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Kartu Navigasi Mini (Terpotong di bawah) */}
                <div className="shrink-0 rounded-2xl bg-[#f2f4f3] p-1 shadow-sm sm:p-1.5">
                  <div className="space-y-2.5 rounded-xl bg-white p-3 text-neutral-900 sm:space-y-3 sm:p-4">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 fill-[#1a2e26] text-white sm:h-5 sm:w-5" />
                    </div>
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

  // PRESET 03: Company Profile
  if (designPreset === 'company-profile') {
    return (
      <section
        className="relative overflow-hidden bg-[#1a2e26] bg-cover bg-center bg-no-repeat py-16 md:py-24"
        style={{ backgroundImage: "url('/api/media-preview/industrial.jpg')" }}
      >
        {/* Overlay gelap agar teks tetap terbaca jelas */}
        <div className="pointer-events-none absolute inset-0 bg-black/30" />

        {/* relative z-10 agar konten berada di atas overlay */}
        <div className="relative z-10 mx-auto h-full w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Ubah ke 12 kolom di desktop: kiri 7 kolom, kanan 5 kolom */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            {/* KOLOM KIRI (Lebih besar: 7/12) */}
            <div className="flex flex-col justify-center pt-16 pb-4 lg:col-span-7 lg:py-24 lg:pr-8">
              {/* Badge */}
              <div className="inline-flex w-fit items-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/60 px-3 py-1.5 text-[11px] font-medium text-white sm:px-3.5 sm:text-xs">
                  Home and Innovative Eco-Driven Companies
                </span>
              </div>

              {/* Konten Utama */}
              <div className="relative mt-5 flex flex-col sm:mt-6">
                <h1 className="text-balance text-[2.125rem] font-medium tracking-[-0.03em] leading-[1.08] text-white sm:text-5xl lg:text-[4rem]">
                  Innovation That Breathes.
                </h1>

                <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-base">
                  Automate accounting, streamline reporting, scale operations for ambitious growing
                  companies.
                </p>

                {/* Tombol CTA */}
                <div className="mt-7 flex flex-col items-stretch gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                  <a
                    href="#book-call"
                    className="inline-flex w-fit items-center justify-center rounded-full bg-white py-2.5 pl-6 pr-2.5 shadow-sm transition hover:bg-neutral-100"
                  >
                    <span className="text-sm font-semibold text-[#162822] sm:text-base">
                      Get Your Free Energy Audit
                    </span>
                    <span className="ml-4 rounded-full bg-gray-950 p-2 text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* KOLOM KANAN (Lebih kecil: 5/12) */}
            <div className="flex flex-col justify-end gap-4 pb-16 lg:col-span-5 lg:py-24">
              {/* Card Utama (Atas) */}
              <div className="flex flex-row items-center gap-4 rounded-2xl bg-white p-4 shadow-lg">
                <img
                  src="/api/media-preview/download.jfif"
                  alt="Team highlight"
                  className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
                />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium uppercase tracking-wider text-emerald-700">
                    Our People
                  </span>
                  <span className="text-xl font-bold text-gray-900 sm:text-2xl">
                    300+ Employees
                  </span>
                  <span className="text-sm leading-snug text-neutral-600">
                    Residential Solutions &amp; Industry-Leading Eco-Driven Enterprises
                  </span>
                </div>
              </div>

              {/* Baris Bawah: 2 Card Sejajar (grid-cols-2 agar lebarnya selalu sama) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Card Kiri: Happy Customer / Project Stats */}
                <div className="flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <img
                      src="/api/media-preview/customer.jfif"
                      alt="Happy customer"
                      className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-emerald-100"
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-neutral-500">Happy Customers</span>
                      <span className="text-lg font-bold text-gray-900">1,240+</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-100 pt-2.5 text-xs">
                    <span className="text-neutral-500">Satisfaction</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                      ★ 4.9 / 5
                    </span>
                  </div>
                </div>

                {/* Card Kanan: Grafik Batang (Energy Savings / Revenue Growth) */}
                <div className="flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 shadow-lg">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-neutral-500">Avg. Savings</span>
                      <span className="text-xl font-bold tracking-tight text-gray-900">
                        $43.88K
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      +38% ↑
                    </span>
                  </div>

                  {/* Mini Bar Chart */}
                  <div className="flex h-12 items-end gap-1.5 pt-1">
                    <span className="h-[35%] flex-1 rounded-t-sm bg-neutral-200" />
                    <span className="h-[55%] flex-1 rounded-t-sm bg-neutral-200" />
                    <span className="h-[45%] flex-1 rounded-t-sm bg-neutral-300" />
                    <span className="h-[75%] flex-1 rounded-t-sm bg-emerald-700/75" />
                    <span className="h-[60%] flex-1 rounded-t-sm bg-neutral-300" />
                    <span className="h-full flex-1 rounded-t-sm bg-[#1a2e26]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // PRESET 04: Product Showcase
  if (designPreset === 'product-showcase') {
    return (
      <section className="m-5 bg-white">
        <div
          className="relative min-h-105 md:min-h-135 overflow-hidden rounded-3xl bg-[#1a2e26] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/api/media-preview/living_room.jpg')" }}
        >
          {/* Overlay gelap agar teks nanti tetap terbaca jelas */}
          <div className="pointer-events-none absolute inset-0 bg-black/40" />

          {/* Placeholder Konten Utama (isi nanti) */}
          <div className="relative z-10 p-8 md:p-12 pb-28">
            <div className="flex gap-2 items-center">
              <span className="p-2 rounded-lg bg-[#6A3D04]">
                <Search className="text-white" size={15} />
              </span>
              <span className="p-2 rounded-lg bg-[#f8f8f8] text-xs font-semibold">
                Find Your Dream Space
              </span>
            </div>
            {/* Headline */}
            <h1 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-[-0.03em] leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Designing Spaces That Feel Like Home.
            </h1>

            {/* Subtext */}
            <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-white/80 sm:text-base">
              Functional interior design and thoughtful spatial planning tailored to your lifestyle
              — from initial 3D concepts to final installation.
            </p>
            <div className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-white/25">
              <div className="flex flex-col pr-4 sm:pr-6">
                <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">100%</p>
                <p className="mt-1 text-xs text-white/75 sm:text-sm">Designed By You</p>
              </div>

              <div className="flex flex-col px-4 sm:px-6">
                <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">12+</p>
                <p className="mt-1 text-xs text-white/75 sm:text-sm">Years of Craft</p>
              </div>

              <div className="flex flex-col pl-4 sm:pl-6">
                <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">250+</p>
                <p className="mt-1 text-xs text-white/75 sm:text-sm">Spaces Transformed</p>
              </div>
            </div>
          </div>

          {/* AREA CUTOUT + BUTTON POJOK KIRI BAWAH */}
          <div className="absolute bottom-0 left-0 z-20 rounded-tr-3xl bg-white pt-4 pr-4">
            {/* Lengkungan atas (inverted radius) */}
            <svg
              className="pointer-events-none absolute -top-6 left-0 h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0z" />
            </svg>

            {/* Lengkungan kanan (inverted radius) */}
            <svg
              className="pointer-events-none absolute bottom-0 -right-6 h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0z" />
            </svg>

            {/* Tombol CTA */}
            <a
              href="#consultation"
              className="inline-flex items-center justify-center rounded-full bg-[#1a1a1a] px-8 py-4 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Schedule a Free Consultation
            </a>
          </div>
        </div>
      </section>
    )
  }
}
