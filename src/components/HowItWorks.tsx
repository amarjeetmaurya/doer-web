import { useEffect, useState } from 'react'
import { ArrowRight, Cpu, Mic, Volume2 } from 'lucide-react'
import { EXECUTION_TIERS, VOICE_LOOP } from '../data/content'

const LOOP_ICONS = [
  <Mic key="mic" className="h-4 w-4" aria-hidden="true" />,
  <Cpu key="cpu" className="h-4 w-4" aria-hidden="true" />,
  <Volume2 key="vol" className="h-4 w-4" aria-hidden="true" />,
]

const LOOP_LABELS = ['Listen', 'Think & Act', 'Respond']

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % VOICE_LOOP.length)
    }, 2200)
    return () => window.clearInterval(timer)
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

        {/* 3-step Voice Loop — quiet step relay (cards stay locked in place) */}
        <div className="relative mb-8 grid grid-cols-1 gap-5 min-[921px]:grid-cols-3">
          {VOICE_LOOP.map((step, idx) => {
            const isActive = idx === activeStep
            const arrowLit = activeStep === idx + 1

            return (
              <article
                key={step.badge}
                onClick={() => setActiveStep(idx)}
                className={`relative flex cursor-pointer flex-col rounded-3xl border p-7 transition-[border-color,background-color,box-shadow] duration-500 ${
                  isActive
                    ? 'border-ink/35 bg-white shadow-[0_16px_36px_-26px_rgba(26,23,21,0.28)]'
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
                  <span
                    className={`pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-500 min-[921px]:inline-flex ${
                      arrowLit
                        ? 'border-accent/45 bg-accent-soft text-accent'
                        : 'border-line-strong bg-white text-ink-muted'
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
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
