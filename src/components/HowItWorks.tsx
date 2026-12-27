import { useEffect, useRef, useState } from 'react'
import { Cpu, Mic, Volume2 } from 'lucide-react'
import { EXECUTION_TIERS, VOICE_LOOP } from '../data/content'

const LOOP_ICONS = [
  <Mic key="mic" className="h-4 w-4" aria-hidden="true" />,
  <Cpu key="cpu" className="h-4 w-4" aria-hidden="true" />,
  <Volume2 key="vol" className="h-4 w-4" aria-hidden="true" />,
]

const LOOP_LABELS = ['Listen', 'Think & Act', 'Respond']

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 921px)')
    let intervalId: number | undefined
    let rafId: number | undefined

    const updateFromScroll = () => {
      rafId = undefined
      const viewportCenter = window.innerHeight * 0.5
      let closestIdx = 0
      let closestDist = Number.POSITIVE_INFINITY

      cardRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const cardCenter = rect.top + rect.height / 2
        const dist = Math.abs(cardCenter - viewportCenter)
        if (dist < closestDist) {
          closestDist = dist
          closestIdx = idx
        }
      })

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx))
    }

    const onScrollOrResize = () => {
      if (rafId !== undefined) return
      rafId = window.requestAnimationFrame(updateFromScroll)
    }

    const teardown = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId)
        intervalId = undefined
      }
      if (rafId !== undefined) {
        window.cancelAnimationFrame(rafId)
        rafId = undefined
      }
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }

    const setup = () => {
      teardown()
      if (mq.matches) {
        intervalId = window.setInterval(() => {
          setActiveStep((prev) => (prev + 1) % VOICE_LOOP.length)
        }, 2200)
      } else {
        updateFromScroll()
        window.addEventListener('scroll', onScrollOrResize, { passive: true })
        window.addEventListener('resize', onScrollOrResize)
      }
    }

    setup()
    mq.addEventListener('change', setup)

    return () => {
      teardown()
      mq.removeEventListener('change', setup)
    }
  }, [])

  return (
    <section id="how-it-works" className="py-[clamp(4.5rem,7.5vw,7rem)]">
      <div className="doer-container">
        <div className="mx-auto mb-12 max-w-[680px] text-center">
          <p className="eyebrow justify-center">How it works</p>
          <h2 className="mb-4 font-sans text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.12] font-semibold tracking-[-0.032em] text-ink">
            Three quiet steps from{' '}
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-0.5 align-middle text-[0.9em] text-accent">
              <Mic className="h-[0.7em] w-[0.7em]" aria-hidden="true" />
              voice
            </span>{' '}
            to action.
          </h2>
          <p className="mx-auto max-w-[56ch] text-[1.02rem] leading-[1.6] text-ink-secondary">
            Instead of bloated loops and constant screen captures, Doer routes
            every request through the lightest, safest path available.
          </p>
        </div>

        {/* 3-step Voice Loop — desktop quiet step relay, mobile scroll-driven flow */}
        <div className="relative mb-8 grid grid-cols-1 gap-9 min-[921px]:grid-cols-3">
          {VOICE_LOOP.map((step, idx) => {
            const isActive = idx === activeStep
            const arrowLit = activeStep === idx + 1

            return (
              <article
                key={step.badge}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                onClick={() => setActiveStep(idx)}
                className={`relative flex cursor-pointer flex-col rounded-3xl border p-7 transition-[border-color,background-color,box-shadow] duration-500 ${
                  isActive
                    ? 'border-ink/35 bg-white shadow-[0_16px_36px_-26px_rgba(26,23,21,0.28)] max-[920px]:border-accent/40 max-[920px]:shadow-[0_18px_40px_-22px_rgba(191,90,43,0.34)]'
                    : 'border-line bg-elevated/55 hover:border-line-strong'
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`font-sans text-[0.8rem] font-semibold transition-colors duration-500 ${
                      isActive ? 'text-ink' : 'text-ink-muted'
                    }`}
                  >
                    {LOOP_LABELS[idx]}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-500 ${
                      isActive
                        ? 'bg-ink text-white shadow-[0_2px_8px_rgba(26,23,21,0.22)]'
                        : 'bg-white text-ink shadow-[0_1px_2px_rgba(26,23,21,0.08)]'
                    }`}
                  >
                    {LOOP_ICONS[idx]}
                  </span>
                </div>

                <h3 className="mb-2 text-[1.22rem] leading-[1.25] font-semibold tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>

                <p className="mb-6 text-[0.93rem] leading-[1.58] text-ink-secondary">
                  {step.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5 text-[0.78rem] text-ink-muted">
                  <span className="font-sans">{step.poweredLabel}</span>
                  <strong className="font-mono text-[0.74rem] font-semibold text-ink">
                    {step.poweredName}
                  </strong>
                </div>

                {idx < VOICE_LOOP.length - 1 && (
                  <>
                    {/* Desktop horizontal handoff arrow */}
                    <span
                      className={`pointer-events-none absolute top-1/2 left-[calc(100%+18px)] z-20 hidden h-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,border-color,background-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[921px]:inline-flex ${
                        arrowLit
                          ? 'w-[58px] border-accent/45 bg-accent-soft text-accent shadow-[0_6px_16px_-8px_rgba(191,90,43,0.45)]'
                          : 'w-7 border-line-strong bg-white text-ink-muted'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center">
                        <span
                          className={`block h-[1.5px] rounded-full bg-current transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            arrowLit ? 'w-[28px]' : 'w-2'
                          }`}
                        />
                        <svg
                          viewBox="0 0 6 10"
                          className="-ml-[4.5px] h-2.5 w-1.5 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M1 1l4 4-4 4" />
                        </svg>
                      </span>
                    </span>

                    {/* Mobile vertical handoff arrow with traveling pulse */}
                    <span
                      className={`pointer-events-none absolute top-[calc(100%+18px)] left-1/2 z-20 inline-flex w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[height,border-color,background-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[921px]:hidden ${
                        arrowLit
                          ? 'h-[58px] border-accent/45 bg-accent-soft text-accent shadow-[0_8px_18px_-8px_rgba(191,90,43,0.48)]'
                          : 'h-7 border-line-strong bg-white text-ink-muted'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="relative inline-flex flex-col items-center">
                        <span
                          className={`relative block w-[1.5px] rounded-full bg-current transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            arrowLit ? 'h-[28px]' : 'h-2'
                          }`}
                        >
                          {arrowLit && (
                            <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_rgba(191,90,43,0.85)] motion-safe:animate-[flowDown_1.25s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
                          )}
                        </span>
                        <svg
                          viewBox="0 0 10 6"
                          className="-mt-[4.5px] h-1.5 w-2.5 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M1 1l4 4 4-4" />
                        </svg>
                      </span>
                    </span>
                  </>
                )}
              </article>
            )
          })}
        </div>

        {/* 3-Tier Execution Engine — dark studio bezel matching the hero mockup & video frame */}
        <div className="rounded-[30px] border border-line-strong bg-elevated p-2.5 shadow-[0_28px_64px_-36px_rgba(26,23,21,0.28)] min-[761px]:p-3">
          <div className="rounded-[22px] border border-[#24201c] bg-[#11100f] p-6 text-white min-[761px]:p-8">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-sans text-[1.45rem] font-semibold tracking-[-0.02em] text-white">
                Smart 3-tier execution engine
              </h3>
              <span className="text-[0.88rem] text-[#b8aea3]">
                Fast when it can be. Thoughtful when it needs to be.
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 min-[921px]:grid-cols-3">
              {EXECUTION_TIERS.map((tier) => (
                <article
                  key={tier.tier}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#1a1816] p-5"
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2 font-sans text-[0.78rem]">
                    <span className="font-semibold text-[#e7dfd6]">
                      {tier.tier}
                    </span>
                    <span className="font-medium text-[#9f958b]">
                      {tier.cost}
                    </span>
                  </div>
                  <h4 className="mb-1.5 text-[1.02rem] font-semibold text-white">
                    {tier.title}
                  </h4>
                  <p className="text-[0.88rem] leading-[1.55] text-[#b8aea3]">
                    {tier.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4.5 text-[0.82rem] text-[#a69c92]">
              <span className="font-mono text-[0.76rem] font-medium text-white">
                Playwright / CDP → Native Accessibility Tree → Guarded Shell
              </span>
              <span>
                AT-SPI2 on Linux today · UI Automation &amp; macOS AX next
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
