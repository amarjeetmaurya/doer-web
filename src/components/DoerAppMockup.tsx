import { useEffect, useRef, useState } from 'react'
import { MOCKUP_SCENES } from '../data/mockupScenes'
import { DoerBotOverlay, type DoerBotMode } from './DoerBotOverlay'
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
  const isLastStep = stepIndex === scene.steps.length - 1
  const showApproval = Boolean(scene.requiresApproval && isLastStep)

  const botMode: DoerBotMode =
    stepIndex === 0
      ? 'idle'
      : showApproval
        ? 'approval'
        : isLastStep
          ? 'done'
          : stepIndex === 1
            ? 'listening'
            : 'running'

  const bubbleText =
    stepIndex === 0
      ? undefined
      : stepIndex === 1
        ? `“${scene.command}”`
        : currentStep?.text

  const bubbleMeta =
    stepIndex === 0
      ? undefined
      : stepIndex === 1
        ? `Listening · ${scene.id === 'youtube' ? 'हिन्दी / Hinglish' : 'Auto-detect'}`
        : currentStep?.meta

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

            {/* Native-style floating Doer Bot mascot + 4-button pill overlay (matches floating_pill.py) */}
            <DoerBotOverlay
              mode={botMode}
              bubbleText={bubbleText}
              bubbleMeta={bubbleMeta}
              showApproval={showApproval}
              approvalTitle={scene.approvalTitle}
              approvalDetail={scene.approvalDetail}
            />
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
