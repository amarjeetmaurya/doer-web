import { useEffect, useState } from 'react'
import { Download, Play } from 'lucide-react'
import { DoerAppMockup } from './DoerAppMockup'

const HERO_TARGETS = [
  {
    id: 'browser',
    label: 'Browser',
    bg: '#2563eb',
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18" />
        <path d="M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    id: 'apps',
    label: 'Apps',
    bg: '#bf5a2b',
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
      </svg>
    ),
  },
  {
    id: 'terminal',
    label: 'Terminal',
    bg: '#2e6650',
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 8 4 4-4 4" />
        <path d="M13 16h5" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email',
    bg: '#c98a1c',
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    ),
  },
]

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_TARGETS.length)
    }, 2300)
    return () => window.clearInterval(timer)
  }, [])

  const target = HERO_TARGETS[activeIdx]

  return (
    <section
      id="top"
      className="pt-[clamp(3.25rem,6.5vw,5.25rem)] pb-[clamp(3rem,6vw,4.5rem)] text-center"
    >
      <div className="doer-container">
        <h1 className="mx-auto mb-6 font-sans text-[clamp(2.55rem,6.2vw,5.15rem)] leading-[1.08] font-semibold tracking-[-0.038em] text-ink">
          <span className="block">Control your</span>
          <span
            className="-my-[0.28em] flex h-[1.68em] items-center justify-center overflow-hidden py-[0.28em]"
            aria-live="polite"
          >
            <span
              key={target.id}
              className="inline-flex animate-word-in items-center gap-[0.24em]"
            >
              <span
                className="inline-flex h-[0.9em] w-[0.9em] shrink-0 -rotate-6 items-center justify-center rounded-[0.24em] text-white shadow-[0_10px_22px_-8px_rgba(26,23,21,0.34),inset_0_2px_1px_rgba(255,255,255,0.3)]"
                style={{ backgroundColor: target.bg }}
                aria-hidden="true"
              >
                <span className="flex h-[62%] w-[62%] items-center justify-center">
                  {target.icon}
                </span>
              </span>
              <span>{target.label}</span>
            </span>
          </span>
          <span className="block">with your voice.</span>
        </h1>

        <p className="mx-auto mb-8 max-w-[54ch] text-[clamp(1rem,1.45vw,1.14rem)] leading-[1.62] text-ink-secondary">
          Doer is a voice-first desktop agent for everyday flow. Speak naturally
          in English, Hindi, or Hinglish — it acts calmly without hijacking your
          mouse or constantly taking screenshots.
        </p>

        <div className="mb-4.5 flex flex-wrap items-center justify-center gap-3">
          <a href="#install" className="btn btn-primary">
            <Download className="h-[17px] w-[17px]" aria-hidden="true" />
            <span>Get Doer</span>
          </a>
          <a href="#capabilities" className="btn btn-secondary">
            <Play className="h-[14px] w-[14px] fill-current" aria-hidden="true" />
            <span>See it in action</span>
          </a>
        </div>

        <p className="mb-10 text-[0.82rem] text-ink-muted">
          Available on Linux today · Windows &amp; macOS coming soon
        </p>

        <DoerAppMockup />
      </div>
    </section>
  )
}
