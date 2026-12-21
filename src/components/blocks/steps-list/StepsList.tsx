'use client'

import React, { useEffect, useRef, useState } from 'react'

export type StepColor = 'violet' | 'forest' | 'wood' | 'orange' | 'navy'
export type StepBgColor = 'cream' | 'white' | 'slate' | 'peach' | 'sage'

export type StepsListBlockData = {
  id?: string | null
  blockType: 'stepsList'
  appearance?: {
    stepColor?: StepColor | null
    backgroundColor?: StepBgColor | null
  } | null
  headline: string
  subheadline?: string | null
  steps?:
    | {
        id?: string | null
        meta: string
        title: string
        description: string
      }[]
    | null
}

const STEP_COLOR_STYLES: Record<
  StepColor,
  {
    circleActive: string
    circleIdle: string
    lineBg: string
    lineCap: string
    lineActive: string
    heading: string
    meta: string
    desc: string
    ring: string
  }
> = {
  violet: {
    circleActive: 'bg-[#9B5DE5] text-white',
    circleIdle: 'bg-[#9B5DE5] text-white lg:bg-[#9B5DE5]/40',
    lineBg: 'bg-[#9B5DE5]/25',
    lineCap: 'bg-[#9B5DE5]/50',
    lineActive: 'bg-[#9B5DE5]',
    heading: 'text-[#231942]',
    meta: 'text-[#7A6F93]',
    desc: 'text-[#5E5475]',
    ring: 'lg:ring-[#231942]',
  },
  forest: {
    circleActive: 'bg-[#1a2e26] text-white',
    circleIdle: 'bg-[#1a2e26] text-white lg:bg-[#1a2e26]/35',
    lineBg: 'bg-[#1a2e26]/20',
    lineCap: 'bg-[#1a2e26]/50',
    lineActive: 'bg-[#1a2e26]',
    heading: 'text-[#162822]',
    meta: 'text-[#4F6B5F]',
    desc: 'text-[#3F534A]',
    ring: 'lg:ring-[#1a2e26]',
  },
  wood: {
    circleActive: 'bg-[#6A3D04] text-white',
    circleIdle: 'bg-[#6A3D04] text-white lg:bg-[#6A3D04]/35',
    lineBg: 'bg-[#6A3D04]/20',
    lineCap: 'bg-[#6A3D04]/50',
    lineActive: 'bg-[#6A3D04]',
    heading: 'text-[#2C1E14]',
    meta: 'text-[#8C6239]',
    desc: 'text-[#5C4738]',
    ring: 'lg:ring-[#2C1E14]',
  },
  orange: {
    circleActive: 'bg-orange-500 text-white',
    circleIdle: 'bg-orange-500 text-white lg:bg-orange-500/35',
    lineBg: 'bg-orange-500/20',
    lineCap: 'bg-orange-500/50',
    lineActive: 'bg-orange-500',
    heading: 'text-neutral-900',
    meta: 'text-orange-600',
    desc: 'text-neutral-600',
    ring: 'lg:ring-neutral-900',
  },
  navy: {
    circleActive: 'bg-[#16273B] text-white',
    circleIdle: 'bg-[#16273B] text-white lg:bg-[#16273B]/35',
    lineBg: 'bg-[#16273B]/20',
    lineCap: 'bg-[#16273B]/50',
    lineActive: 'bg-[#E58A7E]',
    heading: 'text-[#16273B]',
    meta: 'text-[#4B7BA3]',
    desc: 'text-slate-600',
    ring: 'lg:ring-[#E58A7E]',
  },
}

const BG_STYLES: Record<StepBgColor, { bg: string; ringOffset: string }> = {
  cream: { bg: 'bg-[#FAF9F5]', ringOffset: 'lg:ring-offset-[#FAF9F5]' },
  white: { bg: 'bg-white', ringOffset: 'lg:ring-offset-white' },
  slate: { bg: 'bg-[#F8FAFC]', ringOffset: 'lg:ring-offset-[#F8FAFC]' },
  peach: { bg: 'bg-[#FDF4EE]', ringOffset: 'lg:ring-offset-[#FDF4EE]' },
  sage: { bg: 'bg-[#F1F5F2]', ringOffset: 'lg:ring-offset-[#F1F5F2]' },
}

const DEFAULT_STEPS = [
  {
    id: 'default-1',
    meta: 'WEEK 0',
    title: 'Survey',
    description: 'We map every workflow and measure the hours it costs.',
  },
  {
    id: 'default-2',
    meta: 'WEEK 1',
    title: 'Draft',
    description: 'Agent spec, data access and guardrails agreed in writing.',
  },
  {
    id: 'default-3',
    meta: 'WEEK 2',
    title: 'Build',
    description: 'Agents built in your stack and tested on real cases.',
  },
  {
    id: 'default-4',
    meta: 'WEEK 3',
    title: 'Commission',
    description: 'Go-live, team training and a 30-day tuning window.',
  },
]

export const StepsList: React.FC<{ block?: StepsListBlockData }> = ({ block }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const stepColorKey: StepColor = block?.appearance?.stepColor || 'violet'
  const bgKey: StepBgColor = block?.appearance?.backgroundColor || 'cream'

  const theme = STEP_COLOR_STYLES[stepColorKey] || STEP_COLOR_STYLES.violet
  const bgTheme = BG_STYLES[bgKey] || BG_STYLES.cream

  const headline = block?.headline || 'Live in 21 days,\nnot 21 weeks.'
  const subheadline =
    block?.subheadline ||
    'A fixed four-stage build. You see a working agent at the end of week two — and you only sign off when the numbers hold.'
  const steps = block?.steps && block.steps.length > 0 ? block.steps : DEFAULT_STEPS

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const totalScrollable = rect.height - window.innerHeight
      if (totalScrollable <= 0) {
        setProgress(1)
        return
      }

      const current = -rect.top / totalScrollable
      const clamped = Math.max(0, Math.min(1, current))
      setProgress(clamped)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const activeIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length))
  const gridColsClass =
    steps.length === 3 ? 'lg:grid-cols-3' : steps.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-4'

  return (
    <section ref={containerRef} className={`relative lg:h-[260vh] ${bgTheme.bg}`}>
      <div className="py-16 sm:py-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* Header Kiri & Deskripsi Kanan */}
          <div className="grid grid-cols-1 items-end gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2
                className={`whitespace-pre-line text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl ${theme.heading}`}
              >
                {headline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className={`max-w-md text-sm leading-relaxed sm:text-base ${theme.desc}`}>
                {subheadline}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative mt-12 lg:mt-16">
            {/* Garis Background Tipis Horizontal (Desktop Only) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-5 right-0 left-0 hidden h-0.5 lg:block ${theme.lineBg}`}
            >
              <span className={`absolute -top-1 right-0 h-2.5 w-0.5 ${theme.lineCap}`} />
            </div>

            {/* Garis Progress Aktif Horizontal (Desktop Only) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-5 left-0 hidden h-0.75 origin-left transition-all duration-150 ease-out lg:block ${theme.lineActive}`}
              style={{ width: `${Math.max(4, progress * 100)}%` }}
            />

            <div className={`flex flex-col gap-0 lg:grid lg:gap-6 ${gridColsClass}`}>
              {steps.map((step, idx) => {
                const isLast = idx === steps.length - 1
                const isCompleted = idx <= activeIndex
                const isCurrent = idx === activeIndex
                const number = String(idx + 1).padStart(2, '0')

                return (
                  <div
                    key={step.id || idx}
                    className={`relative flex gap-4 lg:flex-col lg:gap-0 lg:transition-opacity lg:duration-300 ${
                      isCompleted ? 'lg:opacity-100' : 'lg:opacity-40'
                    }`}
                  >
                    {/* Garis Vertikal Penghubung (Mobile Only) */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-10 bottom-0 left-5 w-0.5 lg:hidden ${theme.lineBg}`}
                      />
                    )}

                    {/* Lingkaran Nomor */}
                    <div
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                        isCurrent
                          ? `${theme.circleActive} lg:scale-110 lg:ring-2 lg:ring-offset-2 ${theme.ring} ${bgTheme.ringOffset}`
                          : isCompleted
                            ? theme.circleActive
                            : theme.circleIdle
                      }`}
                    >
                      {number}
                    </div>

                    {/* Konten Teks */}
                    <div className={`${isLast ? 'pb-0' : 'pb-8'} lg:pb-0`}>
                      <span
                        className={`block text-[11px] font-semibold uppercase tracking-widest lg:mt-6 ${theme.meta}`}
                      >
                        {step.meta}
                      </span>

                      <h3
                        className={`mt-1 text-xl font-bold tracking-tight sm:text-2xl lg:mt-1.5 ${theme.heading}`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`mt-1.5 max-w-sm text-sm leading-relaxed lg:mt-2.5 ${theme.desc}`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
