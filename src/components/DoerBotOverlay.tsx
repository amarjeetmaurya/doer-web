import { useEffect, useRef } from 'react'
import { Keyboard, Mic, Send, SlidersHorizontal, X } from 'lucide-react'

export type DoerBotMode =
  | 'idle'
  | 'listening'
  | 'transcribing'
  | 'running'
  | 'approval'
  | 'done'
  | 'error'

// Exact state palette from doer/worker/floating_pill.py (Doer brand colors)
const STATE_COLORS: Record<DoerBotMode, string> = {
  idle: '#faf7f2', // warm cream
  listening: '#e07645', // terracotta accent
  transcribing: '#f5d364', // sun gold
  running: '#f5d364', // sun gold
  approval: '#f5d364', // sun gold
  done: '#5fd19f', // sage
  error: '#f08074', // warm coral
}

const OUTER_D_DEFAULT =
  'M12 12 H102 C135 12 158 35 158 68 C158 101 135 124 102 124 H12 L22 109 H102 C126 109 143 92 143 68 C143 44 126 27 102 27 H12 Z'

const INNER_D_DEFAULT =
  'M12 34 H102 C123 34 136 48 136 68 C136 81.2 130 92.2 121 96.9 L121 68 C121 56 114 49 102 49 H12 Z'

const MOUTH_DEFAULT = 'M46.5 89.25 L100.5 89.25 L92.5 98.75 L54.5 98.75 Z'

function buildOuterD(s: number): string {
  const top = 12 - s
  const topIn = 27 - s
  const bot = 124 + s
  const botIn = 109 + s
  return `M12 ${top.toFixed(1)} H102 C135 ${top.toFixed(1)} 158 ${(35 - s * 0.6).toFixed(1)} 158 68 C158 ${(101 + s * 0.6).toFixed(1)} 135 ${bot.toFixed(1)} 102 ${bot.toFixed(1)} H12 L22 ${botIn.toFixed(1)} H102 C126 ${botIn.toFixed(1)} 143 ${(92 + s * 0.6).toFixed(1)} 143 68 C143 ${(44 - s * 0.6).toFixed(1)} 126 ${topIn.toFixed(1)} 102 ${topIn.toFixed(1)} H12 Z`
}

function buildInnerD(s: number): string {
  return `M12 ${(34 - s).toFixed(1)} H102 C123 ${(34 - s).toFixed(1)} 136 ${(48 - s * 0.5).toFixed(1)} 136 68 C136 ${(81.2 + s * 0.45).toFixed(1)} 130 ${(92.2 + s * 0.65).toFixed(1)} 121 ${(96.9 + s * 0.75).toFixed(1)} L121 68 C121 ${(56 - s * 0.5).toFixed(1)} 114 ${(49 - s).toFixed(1)} 102 ${(49 - s).toFixed(1)} H12 Z`
}

function buildMouthD(
  mode: DoerBotMode,
  t: number,
  s: number
): string {
  let cx = 73.5
  let topW = 54
  let botW = 38
  let h = 9.5

  if (mode === 'done') {
    const talk = Math.sin(t * 2.0) * 0.5 + 0.5
    topW = 50 + talk * 10
    botW = 34 + talk * 8
    h = 4 + talk * 11
  } else if (mode === 'listening') {
    const pulse = Math.sin(t * 1.2) * 0.5 + 0.5
    topW = 50 + pulse * 6
    botW = 36 + pulse * 4
    h = 6 + pulse * 4.5
  } else if (
    mode === 'transcribing' ||
    mode === 'running' ||
    mode === 'approval'
  ) {
    topW = 40 + Math.sin(t * 1.4) * 4
    botW = 28 + Math.sin(t * 1.4) * 3
    h = 6.5
    cx = 73.5 + Math.sin(t * 1.1) * 4.5
  }

  const cy = 94 + s * 0.55
  const yTop = cy - h / 2
  const yBot = cy + h / 2
  return `M${(cx - topW / 2).toFixed(1)} ${yTop.toFixed(1)} L${(cx + topW / 2).toFixed(1)} ${yTop.toFixed(1)} L${(cx + botW / 2).toFixed(1)} ${yBot.toFixed(1)} L${(cx - botW / 2).toFixed(1)} ${yBot.toFixed(1)} Z`
}

interface DoerBotOverlayProps {
  mode: DoerBotMode
  bubbleText?: string
  bubbleMeta?: string
  showApproval?: boolean
  approvalTitle?: string
  approvalDetail?: string
}

const BAR_WEIGHTS = [0.55, 0.9, 1.0, 0.85, 0.5]

export function DoerBotOverlay({
  mode,
  bubbleText,
  bubbleMeta,
  showApproval = false,
  approvalTitle,
  approvalDetail,
}: DoerBotOverlayProps) {
  const haloRef = useRef<SVGPathElement | null>(null)
  const outerRef = useRef<SVGPathElement | null>(null)
  const innerRef = useRef<SVGPathElement | null>(null)
  const mouthRef = useRef<SVGPathElement | null>(null)
  const leftEyeRef = useRef<SVGGElement | null>(null)
  const rightEyeRef = useRef<SVGGElement | null>(null)
  const waveRefs = useRef<(HTMLSpanElement | null)[]>([])
  const modeRef = useRef<DoerBotMode>(mode)

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let rafId = 0
    let t = 0
    let dStretch = 0
    let lastTime = performance.now()

    const applyFrame = (m: DoerBotMode, s: number, timeVal: number) => {
      const color = STATE_COLORS[m]

      if (haloRef.current) {
        haloRef.current.setAttribute('d', buildOuterD(s + 1.8))
        haloRef.current.setAttribute('fill', color)
        haloRef.current.setAttribute('opacity', m === 'idle' ? '0' : '0.28')
      }

      if (outerRef.current) {
        outerRef.current.setAttribute('d', buildOuterD(s))
        outerRef.current.setAttribute('fill', color)
      }

      if (innerRef.current) {
        innerRef.current.setAttribute('d', buildInnerD(s * 0.45))
      }

      if (mouthRef.current) {
        mouthRef.current.setAttribute('d', buildMouthD(m, timeVal, s * 0.45))
        mouthRef.current.setAttribute(
          'fill',
          m === 'idle' ? '#faf7f2' : color
        )
        mouthRef.current.setAttribute('opacity', m === 'idle' ? '0.92' : '0.95')
      }

      const blinkPhase = timeVal % 7.2
      const eyeSy =
        !prefersReduced && blinkPhase > 6.7 && blinkPhase < 7.05 ? 0.14 : 1
      if (leftEyeRef.current) {
        leftEyeRef.current.setAttribute(
          'transform',
          `translate(53.5 68) scale(1 ${eyeSy}) translate(-53.5 -68)`
        )
      }
      if (rightEyeRef.current) {
        rightEyeRef.current.setAttribute(
          'transform',
          `translate(93.5 68) scale(1 ${eyeSy}) translate(-93.5 -68)`
        )
      }

      if (m === 'listening') {
        waveRefs.current.forEach((el, i) => {
          if (!el) return
          const phase = timeVal * 3.1 + i * 0.85
          const wave = Math.sin(phase) * 0.5 + 0.5
          const amp = Math.max(
            0.28,
            Math.min(1, (0.34 + wave * 0.56) * BAR_WEIGHTS[i])
          )
          el.style.height = `${Math.max(2, Math.round(amp * 8.5))}px`
        })
      }
    }

    if (prefersReduced) {
      applyFrame(modeRef.current, 0, 0)
      return
    }

    const tick = (now: number) => {
      // Scale step to match floating_pill.py's ~30fps tick rate (33ms)
      const dt = Math.min(0.08, (now - lastTime) / 1000) / 0.033
      lastTime = now

      const m = modeRef.current
      let pulse = 0
      if (m === 'done') {
        t += 0.22 * dt
        pulse = (Math.sin(t) * 0.5 + 0.5) * 6 + 3
      } else if (m === 'listening') {
        t += 0.1 * dt
        pulse = (Math.sin(t) * 0.5 + 0.5) * 3.5 + 1.5
      } else if (m === 'transcribing' || m === 'running' || m === 'approval') {
        t += 0.14 * dt
        pulse = (Math.sin(t) * 0.5 + 0.5) * 2.5 + 1
      } else {
        t += 0.04 * dt
        pulse = 0
      }

      dStretch += (pulse - dStretch) * Math.min(1, 0.14 * dt)
      applyFrame(m, dStretch, t)
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const isListening = mode === 'listening'
  const isBusy =
    mode === 'transcribing' || mode === 'running' || mode === 'approval'
  const isDone = mode === 'done'
  const isError = mode === 'error'

  const stateBorderClass = isListening
    ? 'border-[#e07645]/88 shadow-[0_0_16px_rgba(191,90,43,0.42)]'
    : isBusy
      ? 'border-[#f5d364]/82 shadow-[0_0_14px_rgba(245,211,100,0.28)]'
      : isDone
        ? 'border-[#5fd19f]/80 shadow-[0_0_14px_rgba(46,102,80,0.38)]'
        : isError
          ? 'border-[#f08074]/90 shadow-[0_0_16px_rgba(180,60,47,0.4)]'
          : 'border-[#faf7f2]/18 shadow-[0_14px_32px_rgba(0,0,0,0.58)]'

  return (
    <div
      className="pointer-events-none absolute top-[35px] left-[470px] z-20 flex w-[100px] flex-col items-center select-none"
      aria-live="polite"
    >
      {/* Floating Doer Bot mascot — sleek real-desktop scale */}
      <svg
        width="50"
        height="40"
        viewBox="0 0 172 136"
        fill="none"
        className="overflow-visible drop-shadow-[0_5px_12px_rgba(0,0,0,0.68)]"
        aria-label={`Doer assistant (${mode})`}
      >
        <path
          ref={haloRef}
          d={OUTER_D_DEFAULT}
          fill={STATE_COLORS[mode]}
          opacity={mode === 'idle' ? 0 : 0.28}
        />
        <path
          ref={outerRef}
          d={OUTER_D_DEFAULT}
          fill={STATE_COLORS[mode]}
        />
        <path
          ref={innerRef}
          d={INNER_D_DEFAULT}
          fill="#faf7f2"
          opacity="0.9"
        />
        <path
          ref={mouthRef}
          d={MOUTH_DEFAULT}
          fill={mode === 'idle' ? '#faf7f2' : STATE_COLORS[mode]}
          opacity="0.92"
        />
        {/* Blinking eyes with specular highlights */}
        <g ref={leftEyeRef}>
          <rect x="46" y="55" width="15" height="26" rx="7.5" fill="#fffdf9" />
          <circle cx="51" cy="61.5" r="2.3" fill="#ffffff" opacity="0.95" />
          <circle cx="55.5" cy="66" r="1.1" fill="#f8ebe4" opacity="0.82" />
        </g>
        <g ref={rightEyeRef}>
          <rect x="86" y="55" width="15" height="26" rx="7.5" fill="#fffdf9" />
          <circle cx="91" cy="61.5" r="2.3" fill="#ffffff" opacity="0.95" />
          <circle cx="95.5" cy="66" r="1.1" fill="#f8ebe4" opacity="0.82" />
        </g>
      </svg>

      {/* Compact 4-button capsule toolbar matching floating_pill.py (.bar) */}
      <div
        className={`mt-0.5 inline-flex items-center rounded-full border bg-[#1a1715]/92 px-[3px] py-[2px] backdrop-blur-md transition-[border-color,box-shadow] duration-200 ${stateBorderClass}`}
        aria-hidden="true"
      >
        {/* Mic / live 5-bar waveform */}
        <span
          className={`inline-flex h-[17px] w-[19px] items-center justify-center rounded-full transition-colors duration-200 ${
            isListening
              ? 'bg-[#bf5a2b]/35 text-[#f8ebe4]'
              : 'text-[#faf7f2]'
          }`}
        >
          {isListening ? (
            <span className="inline-flex h-[9px] items-center gap-[1.4px]">
              {BAR_WEIGHTS.map((_, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    waveRefs.current[i] = el
                  }}
                  className="block w-[1.5px] rounded-full bg-[#f8ebe4]"
                  style={{ height: '4px' }}
                />
              ))}
            </span>
          ) : (
            <Mic className="h-[8.5px] w-[8.5px]" strokeWidth={1.9} />
          )}
        </span>

        {/* Keyboard */}
        <span className="inline-flex h-[17px] w-[19px] items-center justify-center rounded-full text-[#faf7f2]">
          <Keyboard className="h-[8.5px] w-[8.5px]" strokeWidth={1.9} />
        </span>

        {/* Sliders / open main window */}
        <span className="inline-flex h-[17px] w-[19px] items-center justify-center rounded-full text-[#faf7f2]">
          <SlidersHorizontal className="h-[8.5px] w-[8.5px]" strokeWidth={1.9} />
        </span>

        {/* Send */}
        <span
          className={`inline-flex h-[17px] w-[19px] items-center justify-center rounded-full transition-colors duration-200 ${
            isBusy
              ? 'bg-[#9a7638]/42 text-[#f5d364]'
              : 'text-[#faf7f2]'
          }`}
        >
          <Send className="h-[8px] w-[8px]" strokeWidth={1.9} />
        </span>
      </div>

      {/* Live speech bubble to the right of the bot (matches .bubble) */}
      {bubbleText && (
        <div
          className={`absolute top-[6px] left-[104px] flex w-[224px] items-start gap-1.5 rounded-[11px] border bg-[#1a1715]/94 px-2.5 py-1.5 text-[#faf7f2] backdrop-blur-md transition-[border-color,box-shadow] duration-200 ${stateBorderClass}`}
        >
          <div className="min-w-0 flex-1">
            <div className="text-[9.5px] leading-[1.35] font-medium text-[#faf7f2]">
              {bubbleText}
            </div>
            {bubbleMeta && (
              <div className="mt-0.5 truncate font-mono text-[8px] text-[#b8aea3]">
                {bubbleMeta}
              </div>
            )}
          </div>
          <X
            className="mt-0.5 h-2.5 w-2.5 shrink-0 text-[#b8aea3]/80"
            aria-hidden="true"
          />
        </div>
      )}

      {/* Approval guard card below the 4-button bar (matches .approval-card) */}
      {showApproval && approvalTitle && (
        <div className="mt-1.5 w-[206px] rounded-[11px] border border-[#f5d364]/85 bg-[#1a1715]/96 p-2 shadow-[0_10px_24px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <div className="mb-0.5 text-[9.5px] font-bold text-[#f5d364]">
            {approvalTitle}
          </div>
          {approvalDetail && (
            <div className="mb-1.5 text-[8.5px] leading-[1.35] text-[#e8e3dc]">
              {approvalDetail}
            </div>
          )}
          <div className="flex justify-end gap-1">
            <span className="rounded-full border border-[#f08074]/55 bg-[#b43c2f]/25 px-2 py-[2px] text-[8.5px] font-semibold text-[#f08074]">
              Deny
            </span>
            <span className="rounded-full border border-[#5fd19f]/65 bg-[#2e6650]/65 px-2 py-[2px] text-[8.5px] font-semibold text-[#e6f1ec]">
              Approve
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
