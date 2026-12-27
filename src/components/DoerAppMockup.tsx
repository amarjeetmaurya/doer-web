import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Globe,
  Mic,
  Pin,
  Settings,
  Volume2,
  X,
} from 'lucide-react'
import { MOCKUP_SCENES } from '../data/mockupScenes'
import { BrandMark, DoerWordmark } from './BrandMark'
import { MockupDesktop } from './MockupDesktop'

const STAGE_WIDTH = 1040
const STAGE_HEIGHT = 650 // exact 16:10 MacBook ratio
const STEP_INTERVAL_MS = 1650

export function DoerAppMockup() {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [scale, setScale] = useState(1)
  const viewportRef = useRef<HTMLDivElement | null>(null)

  const scene = MOCKUP_SCENES[sceneIdx]

  // Uniform proportional scaling (keeps the 16:10 desktop identical on mobile, tablet & desktop)
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const updateScale = () => {
      const next = Math.min(1, el.clientWidth / STAGE_WIDTH)
      if (next > 0) setScale(next)
    }
    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // StrictMode-safe automatic sequence advancing across all 4 workspaces
  useEffect(() => {
    const isLastStep = stepIndex >= scene.steps.length - 1
    const delay = isLastStep ? 2400 : STEP_INTERVAL_MS

    const timer = window.setTimeout(() => {
      if (isLastStep) {
        setSceneIdx((curr) => (curr + 1) % MOCKUP_SCENES.length)
        setStepIndex(0)
      } else {
        setStepIndex((prev) => prev + 1)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [sceneIdx, stepIndex, scene.steps.length])

  const selectScene = (idx: number) => {
    setSceneIdx(idx)
    setStepIndex(0)
  }

  const visibleSteps = scene.steps.slice(0, stepIndex + 1)
  const currentStep = visibleSteps[visibleSteps.length - 1]
  const activeTarget = currentStep?.target ?? 1
  const isListening = stepIndex === 1
  const isRunning = stepIndex > 0 && stepIndex < scene.steps.length - 1
  const showApproval = Boolean(
    scene.requiresApproval && stepIndex === scene.steps.length - 1
  )

  return (
    <div className="mx-auto mt-2 max-w-[1068px] text-left">
      {/* Sleek bezel frame — inner viewport hits exact 1040px on desktop (scale = 1, razor sharp) */}
      <div className="rounded-[20px] border border-line-strong bg-[#e9e4dc] p-1.5 shadow-[0_34px_80px_-34px_rgba(26,23,21,0.38),0_4px_14px_rgba(26,23,21,0.06)] min-[640px]:rounded-[28px] min-[640px]:p-3">
        {/* Responsive 16:10 viewport that measures width & scales uniformly only below 1040px */}
        <div
          ref={viewportRef}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-black/40 bg-[#0d0e12] min-[640px]:rounded-[18px]"
          role="region"
          aria-label="Doer running on a 16:10 desktop"
        >
          <div
            className="relative origin-top-left"
            style={{
              width: `${STAGE_WIDTH}px`,
              height: `${STAGE_HEIGHT}px`,
              transform: scale < 0.999 ? `scale(${scale})` : 'none',
            }}
          >
            {/* Authentic tiled desktop (VS Code + Terminal / YouTube / Browser / Settings) */}
            <MockupDesktop
              scene={scene}
              activeTarget={activeTarget}
              stepIndex={stepIndex}
            />

            {/* Floating always-on-top Doer Companion Window — exact integer offset (322px, 105px) for zero subpixel blur */}
            <div
              className="absolute top-[105px] left-[322px] z-10 flex h-[440px] w-[396px] flex-col overflow-hidden rounded-[12px] border border-[#363636] bg-[#000000] text-white shadow-[0_28px_72px_rgba(0,0,0,0.82),0_0_0_1px_rgba(255,255,255,0.06)]"
              aria-live="polite"
            >
              {/* OS Window titlebar (matches the real Linux/KDE screenshot) */}
              <div className="flex h-[26px] shrink-0 items-center justify-between border-b border-[#1c1c1c] bg-[#141619] px-3 text-[11px] text-[#c8cdd6]">
                <span className="inline-flex items-center gap-1.5 opacity-85" aria-hidden="true">
                  <BrandMark className="h-[11px] w-[11px] text-white" />
                  <Pin className="h-[9.5px] w-[9.5px] opacity-65" />
                </span>
                <span className="font-medium text-[#e4e8ef]">Doer</span>
                <span className="inline-flex items-center gap-1.5 opacity-65" aria-hidden="true">
                  <ChevronDown className="h-[11px] w-[11px]" />
                  <ChevronUp className="h-[11px] w-[11px]" />
                  <X className="h-[11px] w-[11px]" />
                </span>
              </div>

              {/* Inner Doer App UI */}
              <div className="flex min-h-0 flex-1 flex-col gap-2.5 p-3.5">
                {/* Header */}
                <div className="flex items-center justify-between gap-2 border-b border-[#1f1f1f] pb-2.5">
                  <DoerWordmark size="sm" />
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-0.5 text-[9.5px] font-medium text-[#b8b8b8]">
                      <Globe className="h-[10px] w-[10px] opacity-80" aria-hidden="true" />
                      <span>{scene.id === 'youtube' ? 'हिन्दी' : 'Auto'}</span>
                      <ChevronDown className="h-[8.5px] w-[8.5px] opacity-60" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[9.5px] text-[#7a7a7a]">
                      {stepIndex === 0 ? '0 · 0 tok' : scene.stats}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-[8px] border border-[#3a3a3a] bg-[#181818] px-2 py-1 text-[10px] font-semibold text-white">
                      <Volume2 className="h-[10px] w-[10px]" />
                      TTS On
                    </span>
                    <span
                      className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[7px] border border-[#2e2e2e] bg-[#121212] text-[#b8b8b8]"
                      aria-hidden="true"
                    >
                      <Settings className="h-[11px] w-[11px]" />
                    </span>
                  </div>
                </div>

                {/* Mic + Input + Run */}
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-[32px] w-[34px] shrink-0 items-center justify-center rounded-full border text-white transition-colors ${
                      isListening
                        ? 'border-[#782016] bg-[#bd3c2e] shadow-[0_0_0_3px_rgba(216,82,67,0.28)]'
                        : 'border-[#16362a] bg-[#2a5e4a]'
                    }`}
                    aria-hidden="true"
                  >
                    <Mic className="h-[13px] w-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1 truncate rounded-full border border-[#e07645]/60 bg-[#0a0a0a] px-3 py-1.5 text-[10.5px] text-[#c8c8c8] shadow-[0_0_0_2px_rgba(224,118,69,0.12)]">
                    {isListening ? 'Listening…' : scene.command}
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-[10.5px] font-semibold text-white ${
                      isRunning
                        ? 'border-[#782016] bg-[#bd3c2e]'
                        : 'border-[#3a3a3a] bg-[#1e1e1e]'
                    }`}
                  >
                    {isRunning ? 'Stop' : 'Run'}
                  </span>
                </div>

                {/* Feed / Live timeline */}
                <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden pt-1">
                  {stepIndex === 0 ? (
                    <div className="my-auto rounded-xl border border-dashed border-[#262626] bg-[#080808] px-4 py-6 text-center">
                      <div className="mb-1.5 font-serif text-[20px] text-white">
                        Ready when you are.
                      </div>
                      <p className="mx-auto mb-3 max-w-[30ch] text-[10.5px] leading-[1.45] text-[#9b9b9b]">
                        Tap the mic to speak in Hindi, English, or Hinglish — or try a command below.
                      </p>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        <span className="rounded-md border border-[#2a2a2a] bg-[#0f0f0f] px-2.5 py-1 text-[9.5px] text-[#d0d0d0]">
                          Compare plans
                        </span>
                        <span className="rounded-md border border-[#2a2a2a] bg-[#0f0f0f] px-2.5 py-1 text-[9.5px] text-[#d0d0d0]">
                          Check disk space
                        </span>
                      </div>
                    </div>
                  ) : (
                    visibleSteps.map((s) => (
                      <div
                        key={`${scene.id}-${s.text}`}
                        className={`flex items-start gap-2 rounded-[8px] text-[10.5px] leading-[1.4] ${
                          s.kind === 'user'
                            ? 'mb-1 border border-[#262626] bg-[#111111] px-2.5 py-2 font-medium text-white'
                            : s.kind === 'result'
                              ? 'mt-1 border-t border-[#1f1f1f] px-1 pt-2 text-[#f0f0f0]'
                              : s.kind === 'step'
                                ? 'px-1 py-0.5 text-[#eaeaea]'
                                : 'px-1 py-0.5 text-[#888888]'
                        }`}
                      >
                        <span className="mt-[2px] w-3 shrink-0 text-center font-mono">
                          {s.kind === 'user' ? (
                            <span className="font-bold text-[#e07645]">›</span>
                          ) : s.kind === 'result' ? (
                            <span className="font-bold text-[#5fd19f]">✓</span>
                          ) : s.kind === 'step' ? (
                            <span className="inline-block h-1.5 w-1.5 rounded-[1.5px] bg-[#e0b965]" />
                          ) : (
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#3a3a3a]" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className={s.kind === 'step' ? 'font-mono text-[10px]' : ''}>
                            {s.text}
                          </div>
                          {s.meta && (
                            <div className="truncate font-mono text-[9px] text-[#7a7a7a]">
                              {s.meta}
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}

                  {showApproval && scene.approvalTitle && (
                    <div className="mt-auto rounded-lg border border-[#8f6928] bg-[#181209] p-2.5">
                      <div className="mb-0.5 text-[10px] font-semibold text-[#f0cf88]">
                        {scene.approvalTitle}
                      </div>
                      <div className="mb-2 truncate font-mono text-[8.8px] text-[#e8dfd1]">
                        {scene.approvalDetail}
                      </div>
                      <div className="flex gap-1.5">
                        <span className="rounded bg-[#2a5e4a] px-2.5 py-0.5 text-[9.5px] font-semibold text-white">
                          Approve
                        </span>
                        <span className="rounded border border-[#3a3a3a] bg-[#161616] px-2.5 py-0.5 text-[9.5px] text-[#d0d0d0]">
                          Deny
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer hint */}
                <div className="flex items-center justify-between border-t border-[#1f1f1f] pt-2 font-mono text-[8.8px] text-[#6d6d6d]">
                  <span>Local-first · Approval guarded</span>
                  <span>Voice feedback on</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean scene switcher OUTSIDE the 16:10 screen */}
      <div
        className="mt-4 flex flex-wrap items-center justify-center gap-2"
        role="tablist"
        aria-label="Mockup scenes"
      >
        {MOCKUP_SCENES.map((item, idx) => {
          const active = idx === sceneIdx
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold transition-colors duration-200 ${
                active
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-elevated/70 text-ink-secondary hover:border-line-strong hover:text-ink'
              }`}
              onClick={() => selectScene(idx)}
            >
              {active && (
                <span
                  className="absolute bottom-0 left-0 h-[2.5px] bg-[#e07645] transition-all duration-500"
                  style={{
                    width: `${((stepIndex + 1) / scene.steps.length) * 100}%`,
                  }}
                  aria-hidden="true"
                />
              )}
              <span
                className={`inline-flex h-4 w-4 items-center justify-center rounded-full font-mono text-[0.65rem] font-bold ${
                  active ? 'bg-[#e07645] text-white' : 'bg-line text-ink-secondary'
                }`}
              >
                {item.workspace}
              </span>
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
