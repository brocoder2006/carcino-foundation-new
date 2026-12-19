'use client'

import { useId, useState } from 'react'

const META = 'font-mono text-xs font-medium tracking-[.19em] uppercase'

function Logo({
  base,
  sponsor = false,
  small = false,
}: {
  base: string
  sponsor?: boolean
  small?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const size = small
    ? 'size-10'
    : sponsor
      ? 'h-[52px] w-[167px] px-2 sm:h-[62px] sm:w-[204px]'
      : 'size-[52px] sm:size-[62px]'

  return (
    <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-white ${size}`}>
      {failed ? (
        <span className="px-1 text-center text-xs font-bold text-[#492e63]">
          {sponsor ? 'CanPrecise AI' : 'Ribbon'}
        </span>
      ) : (
        <img
          src={`${base}/${sponsor ? 'sponsor.jpg' : 'brand.jpg'}`}
          alt={sponsor ? 'CanPrecise AI — Intelligent Precision Oncology' : 'Our brand — purple ribbon mark'}
          className={sponsor ? 'w-full' : small ? 'w-[36px]' : 'w-[89%]'}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  )
}

export default function PartnershipPage({
  assetBase = '/partner',
}: {
  assetBase?: string
}) {
  const base = assetBase.replace(/\/+$/, '')
  const id = useId()
  const topId = `${id}-top`
  const titleId = `${id}-title`
  const aboutTitleId = `${id}-about-title`

  return (
    <div id={topId} className="relative z-10 w-full bg-[#211629] font-sans text-[#f9f0ee]">
      <div className="w-full">
        <header className="flex h-[72px] items-center justify-between gap-3 px-4 sm:h-[82px] sm:px-8 lg:px-[4.2%]">
          <a
            href={`#${topId}`}
            aria-label="Partnerships, back to top"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-3"
          >
            <Logo base={base} small />
            <span className="font-mono text-sm font-semibold tracking-[.14em] uppercase">
              Partnerships
            </span>
          </a>
        </header>

        <section
          aria-labelledby={titleId}
          className="relative"
        >
          <div className="relative isolate overflow-hidden bg-[#211629] text-[#f9f0ee]">
            <div className="relative isolate flex min-h-[380px] flex-col justify-center overflow-hidden sm:min-h-[420px] lg:min-h-[460px]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_78%,#4c2d56_0%,transparent_63%),radial-gradient(circle,#b58bc452_0.7px,transparent_0.8px)] bg-[length:100%_100%,17px_17px] [mask-image:linear-gradient(#0008,#000)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-[9px] top-[9px] bottom-0 z-10 rounded-t-[10px] border border-b-0 border-[#c6a0d335] sm:inset-x-[13px] sm:top-[13px]" />

              <div className="relative z-10 flex flex-col items-center px-4 py-14 text-center sm:px-6 sm:py-16 lg:py-20">
                <p className={`${META} mb-3 flex items-center gap-2.5 text-[#ebd0ef] sm:mb-3.5`}>
                  <span className="h-px w-5 bg-[#c19bd1] sm:w-8" />
                  Officially joining forces
                  <span className="h-px w-5 bg-[#c19bd1] sm:w-8" />
                </p>

                <h1 id={titleId} className="max-w-full font-display text-[clamp(1.4rem,7.2vw,7rem)] leading-[.94] font-extrabold tracking-[-.05em] uppercase">
                  Partnership
                </h1>

                <div role="group" aria-label="Our brand in partnership with CanPrecise AI" className="mt-5 flex items-center justify-center gap-3.5 sm:mt-6 sm:gap-5">
                  <Logo base={base} />
                  <span aria-hidden="true" className="font-display text-2xl font-light text-[#dfb9ed]">×</span>
                  <Logo base={base} sponsor />
                </div>
              </div>

              <div className="absolute inset-x-8 bottom-6 z-10 hidden items-end justify-end text-[#e5cce9] sm:flex">
                <span className={META}>
                  <span className="mr-2 inline-block size-1.5 rounded-full bg-[#b9dbc8]" /> UK × India
                </span>
              </div>
            </div>

            <section
              aria-labelledby={aboutTitleId}
              className="mx-[9px] mb-[9px] grid gap-3 rounded-b-[10px] border border-[#c6a0d335] bg-[#2d2036] px-5 py-5 sm:mx-[13px] sm:mb-[13px] sm:px-7 sm:py-6 md:grid-cols-[12rem_1fr] md:gap-6 lg:grid-cols-[13rem_1fr] lg:px-9"
            >
              <h2
                id={aboutTitleId}
                className="self-start font-mono text-sm font-medium tracking-[.12em] text-[#e6c9ef] uppercase"
              >
                <span aria-hidden="true" className="mr-2">✳</span>About the partnership
              </h2>
              <p className="max-w-[75ch] text-sm leading-relaxed text-[#f1e3f1] sm:text-base">
                We’re officially partners with <strong className="text-white">CanPrecise AI Pvt. Ltd.</strong>,
                an early-stage precision oncology and health-tech startup building “white-box” clinical
                decision support systems (CDSS) and hospital data infrastructure for cancer care.
                The company operates across the UK and India and is incubating under AIIMS Delhi at
                the NCI, Jhajjar campus. It has been featured in 2026 conference and event coverage,
                including ASCO 2026 abstracts and Bengaluru Tech Summit poster showcases.
              </p>
            </section>
          </div>
        </section>
      </div>
    </div>
  )
}
