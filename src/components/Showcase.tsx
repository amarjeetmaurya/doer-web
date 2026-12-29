import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Languages,
  Layers,
  Play,
  SlidersHorizontal,
  Terminal,
  X,
} from 'lucide-react'
import { SCENARIOS } from '../data/content'

const DEMO_VIDEO_EMBED_URL =
  'https://drive.google.com/file/d/1MbedYquu7_IXxusj5jjLzCj1-HlplbNC/preview'
const DEMO_VIDEO_VIEW_URL =
  'https://drive.google.com/file/d/1MbedYquu7_IXxusj5jjLzCj1-HlplbNC/view?usp=sharing'

const SCENARIO_ICONS: Record<string, React.ReactNode> = {
  browser: <Globe className="h-3.5 w-3.5" aria-hidden="true" />,
  apps: <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />,
  shell: <Terminal className="h-3.5 w-3.5" aria-hidden="true" />,
  voice: <Languages className="h-3.5 w-3.5" aria-hidden="true" />,
}

export function Showcase() {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id)
  const [isPlaying, setIsPlaying] = useState(false)
  const active =
    SCENARIOS.find((scenario) => scenario.id === activeId) ?? SCENARIOS[0]

  return (
    <section id="capabilities" className="py-[clamp(4.5rem,7.5vw,7rem)]">
      <div className="doer-container">
        <div className="mb-12 max-w-[680px]">
          <p className="eyebrow">
            <span className="h-px w-[18px] bg-accent" aria-hidden="true" />
            Capabilities
          </p>
          <h2 className="mb-4 font-sans text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.12] font-semibold tracking-[-0.032em] text-ink">
            Built for the work you{' '}
            <span className="inline-flex items-center gap-2 rounded-full bg-elevated px-3.5 py-0.5 align-middle text-[0.9em] text-accent">
              <Layers className="h-[0.7em] w-[0.7em]" aria-hidden="true" />
              actually
            </span>{' '}
            do every day.
          </h2>
          <p className="max-w-[56ch] text-[1.02rem] leading-[1.6] text-ink-secondary">
            Explore how Doer turns a single spoken sentence into calm,
            predictable desktop actions across your browser, native apps, and
            system tools.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 min-[921px]:grid-cols-[1.18fr_0.82fr]">
          {/* Video frame wrapped in the same clean bezel as the hero mockup */}
          <div className="rounded-[30px] border border-line-strong bg-elevated p-2.5 shadow-[0_28px_64px_-34px_rgba(26,23,21,0.3)] min-[761px]:p-3">
            <div
              className="group relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#24201c] bg-[#0e0d0c] text-white"
              role="region"
              aria-label="Product demo"
            >
              {!isPlaying && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 25% 20%, rgba(191,90,43,0.22), transparent 58%)',
                  }}
                  aria-hidden="true"
                />
              )}

              {/* KDE/Linux style video header bar */}
              <div className="relative flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-3 text-[0.78rem] font-medium text-[#c8bfb3]">
                <span>Product walkthrough</span>
                <span className="inline-flex items-center gap-2 opacity-75">
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  {isPlaying ? (
                    <button
                      type="button"
                      onClick={() => setIsPlaying(false)}
                      className="rounded p-0.5 text-[#c8bfb3] transition-colors hover:bg-white/10 hover:text-white"
                      aria-label="Close video player"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
              </div>

              {isPlaying ? (
                <div className="relative flex min-h-[300px] flex-1 bg-black">
                  <iframe
                    src={DEMO_VIDEO_EMBED_URL}
                    title="Doer product walkthrough video"
                    className="aspect-video h-full w-full flex-1 border-0 bg-black"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="relative flex flex-1 cursor-pointer flex-col items-center justify-center px-6 py-10 text-center"
                  aria-label="Play Doer walkthrough video"
                >
                  <div
                    className="mx-auto mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-250 group-hover:scale-105 group-hover:border-accent group-hover:bg-accent"
                    aria-hidden="true"
                  >
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                  <h3 className="mb-2 font-sans text-[1.6rem] font-semibold tracking-[-0.02em] text-white">
                    Watch Doer in action
                  </h3>
                  <p className="mx-auto max-w-[34ch] text-[0.88rem] text-[#b8aea3]">
                    Click to play the recorded desktop walkthrough right inside
                    this frame.
                  </p>
                </button>
              )}

              <div className="relative flex shrink-0 items-center justify-between border-t border-white/10 px-5 py-3 text-[0.78rem] text-[#a89e94]">
                <span>Live desktop · Browser &amp; native apps</span>
                {isPlaying ? (
                  <a
                    href={DEMO_VIDEO_VIEW_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#d9d0c6] transition-colors hover:text-white"
                  >
                    Open in Drive
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span>Click to play</span>
                )}
              </div>
            </div>
          </div>

          {/* Clean Interactive Scenario Panel */}
          <div className="flex flex-col rounded-[30px] border border-line bg-elevated/65 p-6">
            <div
              className="mb-6 grid grid-cols-1 gap-2 min-[540px]:grid-cols-2"
              role="tablist"
              aria-label="Example scenarios"
            >
              {SCENARIOS.map((item) => {
                const isActive = item.id === active.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-left text-[0.82rem] font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-white text-ink-secondary hover:border-line-strong hover:text-ink'
                    }`}
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className={isActive ? 'text-white/90' : 'text-ink/60'}>
                      {SCENARIO_ICONS[item.id]}
                    </span>
                    <span className="truncate">{item.tab}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-1 flex-col gap-5" aria-live="polite">
              <div className="border-l-2 border-ink/25 pl-4">
                <div className="mb-1 text-[0.76rem] font-medium text-ink-muted">
                  Spoken in {active.language}
                </div>
                <div className="text-[1.02rem] leading-[1.45] font-semibold text-ink">
                  {active.prompt}
                </div>
              </div>

              <ol className="flex flex-col gap-3 border-t border-line pt-4">
                {active.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[0.88rem] leading-[1.5] text-ink-secondary"
                  >
                    <span className="mt-0.5 inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-white text-[0.72rem] font-semibold text-ink shadow-[0_1px_2px_rgba(26,23,21,0.08)]">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              {/* Calm plain sans-serif footer row */}
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-[0.8rem] text-ink-muted">
                <span className="font-semibold text-ink">
                  {active.engineLabel}
                </span>
                <span>{active.note}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
