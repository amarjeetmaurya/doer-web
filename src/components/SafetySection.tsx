import { useState } from 'react'
import {
  Check,
  Eye,
  Lock,
  OctagonX,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react'
import { SAFETY_PILLARS } from '../data/content'

const SAFETY_ICONS = {
  shield: <ShieldCheck className="h-[17px] w-[17px]" aria-hidden="true" />,
  lock: <Lock className="h-[17px] w-[17px]" aria-hidden="true" />,
  eye: <Eye className="h-[17px] w-[17px]" aria-hidden="true" />,
  stop: <OctagonX className="h-[17px] w-[17px]" aria-hidden="true" />,
} as const

type Decision = 'pending' | 'denied' | 'approved'

export function SafetySection() {
  const [decision, setDecision] = useState<Decision>('pending')

  return (
    <section id="safety" className="py-[clamp(4.5rem,7.5vw,7rem)]">
      <div className="doer-container">
        <div className="mb-12 max-w-[680px]">
          <p className="eyebrow">
            <span className="h-px w-[18px] bg-accent" aria-hidden="true" />
            Trust &amp; control
          </p>
          <h2 className="mb-4 font-sans text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.12] font-semibold tracking-[-0.032em] text-ink">
            An assistant you can trust with a{' '}
            <span className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-3.5 py-0.5 align-middle text-[0.9em] text-sage">
              <ShieldCheck className="h-[0.7em] w-[0.7em]" aria-hidden="true" />
              real
            </span>{' '}
            desktop.
          </h2>
          <p className="max-w-[56ch] text-[1.02rem] leading-[1.6] text-ink-secondary">
            Power without blind automation. Doer pauses before anything
            irreversible, ignores secrets, and stops the moment you say so.
          </p>
        </div>

        {/* Asymmetric split: interactive approval preview + calm flat hairline trust list */}
        <div className="grid grid-cols-1 items-center gap-10 min-[921px]:grid-cols-[0.96fr_1.04fr] min-[921px]:gap-14">
          {/* Left: Real interactive approval card preview inside matching bezel */}
          <div className="rounded-[30px] border border-line-strong bg-elevated p-2.5 shadow-[0_28px_64px_-36px_rgba(26,23,21,0.28)] min-[761px]:p-3">
            <div className="rounded-[22px] border border-[#24201c] bg-[#0e0d0c] p-6 text-white min-[761px]:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5 text-[0.78rem] text-[#b8aea3]">
                <span className="inline-flex items-center gap-2 font-medium text-white">
                  <ShieldAlert className="h-4 w-4 text-[#e0b965]" aria-hidden="true" />
                  Approval required
                </span>
                <span className="text-[0.74rem] text-[#9b9288]">
                  Paused safely
                </span>
              </div>

              <div className="mb-5">
                <p className="mb-2 text-[0.82rem] text-[#b8aea3]">
                  Doer wants to run a risky shell command:
                </p>
                <div className="rounded-xl border border-white/10 bg-[#181614] px-4 py-3 font-mono text-[0.84rem] text-[#f5efe6]">
                  <span className="mr-2 text-[#e0b965]">$</span>
                  git push origin main --force
                </div>
              </div>

              {decision === 'pending' ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDecision('denied')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-4 py-2 text-[0.82rem] font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Deny
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision('approved')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#e0b965]/40 bg-[#e0b965] px-4 py-2 text-[0.82rem] font-semibold text-[#1a1715] transition-opacity hover:opacity-90"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Approve once
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-[0.84rem]">
                  <span
                    className={`inline-flex items-center gap-2 font-medium ${
                      decision === 'denied' ? 'text-[#f0cf88]' : 'text-[#9be0c1]'
                    }`}
                  >
                    {decision === 'denied' ? (
                      <>
                        <X className="h-4 w-4" aria-hidden="true" />
                        Blocked — nothing was pushed.
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Allowed once — never saved silently.
                      </>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDecision('pending')}
                    className="inline-flex items-center gap-1 text-[0.76rem] font-medium text-[#b8aea3] transition-colors hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-[0.74rem] text-[#8d847b]">
                <span>Try clicking Deny or Approve</span>
                <span>Guard active</span>
              </div>
            </div>
          </div>

          {/* Right: Clean editorial trust list (hairline dividers, no boxy cards) */}
          <div className="flex flex-col divide-y divide-line border-y border-line">
            {SAFETY_PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex items-start gap-4 py-5.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-elevated/70 text-ink">
                  {SAFETY_ICONS[pillar.icon]}
                </span>
                <div>
                  <h3 className="mb-1 text-[1.04rem] font-semibold tracking-[-0.015em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-[0.92rem] leading-[1.58] text-ink-secondary">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
