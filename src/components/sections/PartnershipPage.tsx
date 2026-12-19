'use client'

import { useEffect, useId, useRef, useState } from 'react'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const SCROLL_DISTANCE = 104
const CONTACT_AT = 0.86
const META = 'font-mono text-xs font-medium tracking-[.19em] uppercase'

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const smoothstep = (value: number) => value * value * (3 - 2 * value)
const approachStart = (sectionTop: number) => Math.min(sectionTop, 84)

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      <path d={up ? 'M12 20V5m-6 6 6-6 6 6' : 'M12 4v15m-6-6 6 6 6-6'} />
    </svg>
  )
}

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

function HandArtwork({ base, progress }: { base: string; progress: number }) {
  const [reachFailed, setReachFailed] = useState(false)
  const [gripFailed, setGripFailed] = useState(false)
  const remaining = 1 - smoothstep(clamp(progress / CONTACT_AT))
  const grip = reachFailed || gripFailed
    ? 1
    : smoothstep(clamp((progress - 0.68) / (CONTACT_AT - 0.68)))
  const settle = clamp((progress - CONTACT_AT) / (1 - CONTACT_AT))
  const dip = 15 * Math.sin(Math.PI * smoothstep(settle)) ** 2

  return (
    <svg viewBox="0 -36 1536 805" aria-hidden="true" className="h-auto w-full overflow-visible">
      <g fill="none" stroke="#dabddd">
        <circle cx="768" cy="298" r="339" opacity=".30" strokeWidth="3" strokeDasharray="2 14" />
        <circle cx="768" cy="298" r="288" opacity=".17" strokeWidth="2" />
        <path d="M232 240h68m936 0h68M768 616v67" opacity=".32" strokeWidth="3" strokeDasharray="3 10" />
      </g>

      <g className="isolate">
        <g opacity={1 - grip}>
          {(['left', 'right'] as const).map((side) => {
            const left = side === 'left'
            const direction = left ? -1 : 1
            const x = (100 * remaining - 14) * direction
            const y = -94 + 59 * remaining
            const angle = remaining * 1.2 * direction

            return (
              <image
                key={side}
                href={`${base}/handshake-reach-${side}.webp`}
                width="1536"
                height="864"
                transform={`translate(${x} ${y}) rotate(${angle} ${left ? 140 : 1396} 769)`}
                onError={() => setReachFailed(true)}
              />
            )
          })}
        </g>

        <g opacity={grip} transform={`translate(0 ${dip})`} className="mix-blend-plus-lighter">
          {gripFailed ? (
            <g stroke="#432419" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
              <path fill="#d68e52" d="M1536 769h-320L920 470l-113-82-179-28q-35-9-49-34l-51-99q-13-28 13-45 17-12 34 0-17-34 8-49 20-13 46 3-9-30 15-41 22-11 45 7 1-25 29-30 35-5 48 22l43 69q70-34 122 21l78 79 527 326Z" />
              <path fill="#9b5c39" d="M0 769V611L488 365q56-32 83-84l53-95q32-57 88-58l84-78q29-27 52-7 24 22 2 51l-45 48q63-27 95 11l54 96q35 60 0 110l-46 67q-28 37-78 48l-143 32-390 263Z" />
              <path fill="#e8a66d" d="M564 158q22-21 49-6l77 42q28 16 15 40-12 26-43 14l-95-41q-30-17-3-49Zm-33 54q15-23 42-13l94 43q28 13 16 40-14 24-45 11l-92-40q-24-12-15-41Zm-15 51q16-23 44-10l75 34q24 12 12 37-12 21-39 13l-77-32q-28-13-15-42Z" />
              <path fill="none" d="M821 175q58 20 76 77m-180 91q47 17 72 56m-162 17q-56 72-160 131m549-148q104 56 181 129" />
            </g>
          ) : (
            <image
              href={`${base}/handshake-grip.webp`}
              width="1536"
              height="769"
              preserveAspectRatio="none"
              onError={() => setGripFailed(true)}
            />
          )}
        </g>
      </g>
    </svg>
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
  const aboutId = `${id}-about`
  const aboutTitleId = `${id}-about-title`

  const track = useRef<HTMLElement>(null)
  const poster = useRef<HTMLDivElement>(null)
  const about = useRef<HTMLElement>(null)
  const aboutTitle = useRef<HTMLHeadingElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const section = track.current
    const panel = poster.current
    if (!section || !panel) return

    const motion = window.matchMedia(REDUCED_MOTION)
    let frame = 0
    let previous = 0
    let start = 0
    let dirty = true
    let target = 0
    let displayed = 0

    const tick = (now: number) => {
      frame = 0
      if (dirty) {
        target = motion.matches
          ? 1
          : clamp((start - section.getBoundingClientRect().top) / SCROLL_DISTANCE)
        dirty = false
      }

      const elapsed = previous ? Math.min(now - previous, 64) : 16
      const delta = target - displayed
      displayed = motion.matches || Math.abs(delta) < 0.001
        ? target
        : displayed + delta * (1 - Math.exp(-elapsed / 44))

      setProgress(displayed)
      previous = displayed === target ? 0 : now
      if (displayed !== target) frame = requestAnimationFrame(tick)
    }

    const update = () => {
      dirty = true
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const measure = () => {
      panel.style.setProperty('--frame-height', `${panel.offsetHeight}px`)
      start = approachStart(section.getBoundingClientRect().top + window.scrollY)
      update()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(section)
    observer.observe(panel)
    measure()

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', measure)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', measure)
    }
  }, [])

  function goToAbout() {
    aboutTitle.current?.focus({ preventScroll: true })
    about.current?.scrollIntoView({ block: 'nearest' })
  }

  function connect() {
    if (progress >= 0.98 || window.matchMedia(REDUCED_MOTION).matches) {
      goToAbout()
      return
    }

    const section = track.current
    if (!section) return

    const sectionTop = window.scrollY + section.getBoundingClientRect().top
    window.scrollTo({
      top: sectionTop - approachStart(sectionTop) + SCROLL_DISTANCE,
      behavior: 'smooth',
    })
  }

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
          ref={track}
          aria-labelledby={titleId}
          className="relative min-h-[100svh] motion-reduce:min-h-0"
        >
          <div
            ref={poster}
            className="sticky top-[min(0px,calc(100svh_-_var(--frame-height,var(--poster-height))))] isolate overflow-hidden bg-[#211629] text-[#f9f0ee] [--poster-height:490px] sm:[--poster-height:560px] lg:[--poster-height:660px] xl:[--poster-height:680px] motion-reduce:static"
          >
            <div className="relative isolate flex min-h-[var(--poster-height)] flex-col justify-between overflow-hidden">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_78%,#4c2d56_0%,transparent_63%),radial-gradient(circle,#b58bc452_0.7px,transparent_0.8px)] bg-[length:100%_100%,17px_17px] [mask-image:linear-gradient(#0008,#000)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-[9px] top-[9px] bottom-0 z-10 rounded-t-[10px] border border-b-0 border-[#c6a0d335] sm:inset-x-[13px] sm:top-[13px]" />

              <div className="absolute inset-x-6 top-6 flex items-center justify-between text-[#dcbedf] sm:inset-x-8 sm:top-8">
                <span className={META}><span aria-hidden="true" className="mr-2">✳</span> Announcement</span>
                <span className={META}>2026 / 01</span>
              </div>

              <div className="relative z-10 flex flex-col items-center px-4 pt-[79px] text-center sm:px-6 sm:pt-[77px]">
                <p className={`${META} mb-3 flex items-center gap-2.5 text-[#ebd0ef] sm:mb-3.5`}>
                  <span className="h-px w-5 bg-[#c19bd1] sm:w-8" />
                  Officially joining forces
                  <span className="h-px w-5 bg-[#c19bd1] sm:w-8" />
                </p>

                <h1 id={titleId} className="max-w-full font-display text-[clamp(1.4rem,7.2vw,7rem)] leading-[.94] font-extrabold tracking-[-.05em] uppercase">
                  Partnership
                </h1>
                <p className="font-editorial text-[clamp(1.35rem,5.2vw,5.2rem)] leading-[1.02] text-[#dcb5eb] italic">
                  Announcement
                </p>

                <div role="group" aria-label="Our brand in partnership with CanPrecise AI" className="mt-5 flex items-center justify-center gap-3.5 sm:mt-6 sm:gap-5">
                  <Logo base={base} />
                  <span aria-hidden="true" className="font-display text-2xl font-light text-[#dfb9ed]">×</span>
                  <Logo base={base} sponsor />
                </div>
              </div>

              <div className="pointer-events-none relative mt-14 flex w-full justify-center sm:mt-16 lg:mt-20">
                <div className="w-[clamp(438px,69vw,570px)] shrink-0 lg:w-[min(65vw,650px)]">
                  <HandArtwork base={base} progress={progress} />
                </div>
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[92px] bg-gradient-to-t from-[#211629]/90 to-transparent" />

              <div className="absolute inset-x-8 bottom-6 z-10 hidden items-end justify-between text-[#e5cce9] sm:flex">
                <span className={META}>Fig. 01 / The connection</span>
                <span className={META}>
                  <span className="mr-2 inline-block size-1.5 rounded-full bg-[#b9dbc8]" /> UK × India
                </span>
              </div>

              <button
                type="button"
                onClick={connect}
                className="absolute bottom-5 left-1/2 z-20 inline-flex min-h-11 -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#bda0c8] bg-[#2d1d36] px-4 text-sm font-semibold transition-colors hover:bg-[#553663] focus-visible:outline-2 focus-visible:outline-offset-4 sm:bottom-6"
              >
                <Arrow />
                <span className="motion-reduce:hidden">
                  {progress >= 0.98 ? 'Meet our partner' : 'Scroll to connect'}
                </span>
                <span className="hidden motion-reduce:inline">Meet our partner</span>
              </button>
            </div>

            <section
              ref={about}
              id={aboutId}
              aria-labelledby={aboutTitleId}
              className="mx-[9px] mb-[9px] grid gap-3 rounded-b-[10px] border border-[#c6a0d335] bg-[#2d2036] px-5 py-5 sm:mx-[13px] sm:mb-[13px] sm:px-7 sm:py-6 md:grid-cols-[12rem_1fr] md:gap-6 lg:grid-cols-[13rem_1fr] lg:px-9"
            >
              <h2
                ref={aboutTitle}
                id={aboutTitleId}
                tabIndex={-1}
                className="self-start font-mono text-sm font-medium tracking-[.12em] text-[#e6c9ef] uppercase focus-visible:outline-2 focus-visible:outline-offset-4"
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

        <footer className="flex items-center justify-between gap-3 border-t border-[#c6a0d330] px-4 py-4 text-[#dcbedf] sm:px-8 lg:px-[4.2%]">
          <span className={META}>Partnerships / 2026</span>
          <a href={`#${topId}`} className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-[#f9f0ee] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            Back to top <Arrow up />
          </a>
        </footer>
      </div>
    </div>
  )
}
