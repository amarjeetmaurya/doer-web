import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  Languages,
  Lock,
  Mic,
  OctagonX,
  ShieldCheck,
  Zap,
} from 'lucide-react'

const VOICE_EXAMPLES = [
  {
    id: 'hinglish',
    quote: '“Kal ke demo ke liye Alex ko reply draft kar do.”',
    note: 'Auto-detected Hinglish · Drafted in English',
    result: 'Ready to send · Waiting for confirm',
  },
  {
    id: 'hindi',
    quote: '“सिस्टम की डार्क थीम चालू कर दो।”',
    note: 'Auto-detected Hindi · Native UI tree',
    result: 'Dark theme enabled',
  },
  {
    id: 'tamil',
    quote: '“யூடியூப் திறந்து லோ-ஃபை மியூசிக் பிளே பண்ணு.”',
    note: 'Auto-detected Tamil · Fast-path action',
    result: 'Playing “Midnight Focus”',
  },
  {
    id: 'english',
    quote: '“Open terminal and check available disk space.”',
    note: 'Auto-detected English · Guarded shell',
    result: '118 GB free · Tree clean',
  },
]

const INDIAN_LANGUAGES =
  'हिन्दी · বাংলা · ગુજરાતી · ಕನ್ನಡ · മലയാളം · मराठी · ଓଡ଼ିଆ · ਪੰਜਾਬੀ · தமிழ் · తెలుగు · English'

function MiniCard({
  tag,
  title,
  description,
  chipIcon,
  chipLabel,
}: {
  tag: string
  title: string
  description: string
  chipIcon: React.ReactNode
  chipLabel: string
}) {
  return (
    <article className="flex flex-1 flex-col rounded-3xl border border-line bg-elevated/65 p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong">
      <div className="mb-3 font-sans text-[0.78rem] font-semibold tracking-[0.01em] text-ink-muted">
        {tag}
      </div>

      <h3 className="mb-2 text-[1.12rem] leading-[1.28] font-semibold tracking-[-0.02em] text-ink">
        {title}
      </h3>

      <p className="mb-6 text-[0.92rem] leading-[1.58] text-ink-secondary">
        {description}
      </p>

      <div className="mt-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.76rem] font-medium text-ink-secondary shadow-[0_1px_2px_rgba(26,23,21,0.06)]">
          <span className="text-ink/70" aria-hidden="true">
            {chipIcon}
          </span>
          {chipLabel}
        </span>
      </div>
    </article>
  )
}

export function ValueStrip() {
  const [voiceIdx, setVoiceIdx] = useState(0)
  // Staggered phase: 0 = quote only, 1 = note appears, 2 = result appears
  const [phase, setPhase] = useState<0 | 1 | 2>(2)

  useEffect(() => {
    const delays = [900, 950, 2600]
    const timer = window.setTimeout(() => {
      if (phase < 2) {
        setPhase((prev) => (prev + 1) as 0 | 1 | 2)
      } else {
        setVoiceIdx((prev) => (prev + 1) % VOICE_EXAMPLES.length)
        setPhase(0)
      }
    }, delays[phase])
    return () => window.clearTimeout(timer)
  }, [voiceIdx, phase])

  const activeVoice = VOICE_EXAMPLES[voiceIdx]

  return (
    <section className="py-[clamp(4.5rem,7.5vw,7rem)]">
      <div className="doer-container">
        <div className="mx-auto mb-12 max-w-[740px] text-center">
          <h2 className="font-sans text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.14] font-semibold tracking-[-0.032em] text-ink">
            Built for people who{' '}
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-0.5 align-middle text-[0.88em] text-accent">
              <Zap className="h-[0.72em] w-[0.72em]" aria-hidden="true" />
              just want it done
            </span>
            .
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-[1.02rem] text-ink-secondary">
            Quiet, fast, and respectful of your focus. Every detail is designed
            around real desktop work instead of flashy demos.
          </p>
        </div>

        {/* 2 · 1 (tall featured) · 2 bento rhythm */}
        <div className="grid grid-cols-1 items-stretch gap-5 min-[921px]:grid-cols-3">
          {/* Left column */}
          <div className="flex flex-col gap-5">
            <MiniCard
              tag="Flow"
              title="Stay in flow, hands-free"
              description="Stop breaking concentration to hunt through tabs, menus, and shortcuts. Speak the outcome once and keep moving."
              chipIcon={<Zap className="h-3.5 w-3.5" />}
              chipLabel="0-token fast-path"
            />
            <MiniCard
              tag="Speed"
              title="Semantic, not screenshots"
              description="Reads your browser DOM and native OS accessibility tree directly — fast, lightweight, and Wayland-safe by design."
              chipIcon={<ShieldCheck className="h-3.5 w-3.5" />}
              chipLabel="Screenshot-free"
            />
          </div>

          {/* Center tall featured card */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-[#e6be43] bg-[#f7d868] p-7 text-ink shadow-[0_22px_48px_-28px_rgba(180,136,18,0.5)]">
            <div className="mb-5 flex items-center justify-between gap-2 font-sans text-[0.8rem] font-semibold text-ink/75">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                Multilingual voice
              </span>
              <span className="font-medium text-ink/65">Saaras &amp; Bulbul</span>
            </div>

            <h3 className="mb-3 text-[1.48rem] leading-[1.18] font-semibold tracking-[-0.025em] text-ink">
              “Speak the way you think — in your language.”
            </h3>

            <p className="mb-4 text-[0.95rem] leading-[1.58] text-ink/82">
              Auto-detect or pick any of 10 Indian languages, English, or
              Hinglish directly from the header — speech recognition, reasoning,
              and voice replies all follow automatically.
            </p>

            <p className="mb-6 text-[0.76rem] leading-[1.6] font-medium text-ink/70">
              {INDIAN_LANGUAGES}
            </p>

            {/* Staggered dark voice → result card: mic, arrow, divider & check stay locked in place */}
            <div
              className="mt-auto rounded-2xl border border-ink/15 bg-ink p-4 text-white shadow-[0_18px_34px_-18px_rgba(26,23,21,0.65)]"
              aria-live="polite"
            >
              <div className="mb-3 flex min-h-[42px] items-start gap-2.5">
                <span
                  className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f7d868] text-ink transition-shadow duration-500 ${
                    phase === 0
                      ? 'shadow-[0_0_0_5px_rgba(247,216,104,0.22)]'
                      : 'shadow-[0_0_0_2px_rgba(247,216,104,0.08)]'
                  }`}
                >
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p
                  key={`q-${activeVoice.id}`}
                  className="text-[0.86rem] leading-[1.45] font-semibold text-white transition-opacity duration-500"
                  style={{ animation: 'fadeInSoft 420ms ease-out both' }}
                >
                  {activeVoice.quote}
                </p>
              </div>

              <div className="mb-3 flex min-h-[18px] items-center gap-1.5 pl-9.5 text-[0.74rem] font-medium whitespace-nowrap text-[#b8aea3]">
                <ArrowRight
                  className={`h-3 w-3 shrink-0 transition-colors duration-400 ${
                    phase >= 1 ? 'text-[#f7d868]/85' : 'text-white/20'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`truncate transition-opacity duration-450 ${
                    phase >= 1 ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {activeVoice.note}
                </span>
              </div>

              <div className="flex min-h-[30px] items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[0.8rem] font-medium text-[#f5efe6]">
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Check
                    className={`h-3.5 w-3.5 shrink-0 transition-colors duration-400 ${
                      phase >= 2 ? 'text-[#f7d868]' : 'text-white/20'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`truncate transition-opacity duration-450 ${
                      phase >= 2 ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {activeVoice.result}
                  </span>
                </span>
              </div>
            </div>
          </article>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            <MiniCard
              tag="Safety"
              title="Asks before irreversible steps"
              description="Always pauses for your confirmation before sending messages, paying, deleting files, or running risky commands."
              chipIcon={<Lock className="h-3.5 w-3.5" />}
              chipLabel="Human in the loop"
            />
            <MiniCard
              tag="Control"
              title="Interrupt anytime"
              description="Cancel an active task or cut off voice playback immediately whenever you want to take the wheel back."
              chipIcon={<OctagonX className="h-3.5 w-3.5" />}
              chipLabel="Esc to stop"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
