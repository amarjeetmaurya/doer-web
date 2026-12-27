import { useEffect, useRef } from 'react'

const VOICE_PHRASE =
  '“Draft a reply to Alex”   ·   “YouTube khol ke lo-fi play karo”   ·   “Check disk space and git status”   ·   “டார்க் தீம் ஆன் பண்ணு”   ·   “নতুন ট্যাব খোলো”   ·   “नया टैब खोलो”   ·   '

const INTENT_PHRASE =
  'Playwright → Focus Composer   ·   Browser → Play Midnight Focus   ·   Guarded Shell → df -h /home   ·   AT-SPI2 → Dark Theme   ·   Auto-detect → தமிழ் / বাংলা / हिन्दी   ·   '

// Repeat enough times so every pixel of the 1600px+ path is ALWAYS filled during wrap-around
const VOICE_REPEATED = VOICE_PHRASE.repeat(4)
const INTENT_REPEATED = INTENT_PHRASE.repeat(4)

export function LogoRibbonDivider() {
  const voiceMeasureRef = useRef<SVGTextElement | null>(null)
  const intentMeasureRef = useRef<SVGTextElement | null>(null)
  const voicePathRef = useRef<SVGTextPathElement | null>(null)
  const intentPathRef = useRef<SVGTextPathElement | null>(null)

  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()
    let voiceOffset = 0
    let intentOffset = 0
    let voicePeriod = 0
    let intentPeriod = 0

    const measure = () => {
      if (voiceMeasureRef.current) {
        voicePeriod = voiceMeasureRef.current.getComputedTextLength()
      }
      if (intentMeasureRef.current) {
        intentPeriod = intentMeasureRef.current.getComputedTextLength()
      }
    }

    measure()
    // Re-measure once web fonts finish loading so the wrap seam stays mathematically exact
    document.fonts?.ready.then(measure)

    const tick = (now: number) => {
      const dt = Math.min(64, now - lastTime) / 1000 // seconds, clamped for tab switches
      lastTime = now

      if (voicePeriod > 0 && voicePathRef.current) {
        // Moves smoothly left by exact single-phrase modulo (zero jump, zero gap)
        voiceOffset = (voiceOffset + 42 * dt) % voicePeriod
        voicePathRef.current.setAttribute('startOffset', `${-voiceOffset}px`)
      }

      if (intentPeriod > 0 && intentPathRef.current) {
        // Moves smoothly right by exact single-phrase modulo (zero jump, zero gap)
        intentOffset = (intentOffset + 38 * dt) % intentPeriod
        intentPathRef.current.setAttribute(
          'startOffset',
          `${intentOffset - intentPeriod}px`
        )
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  return (
    <div
      className="pointer-events-none relative -mt-12 flex w-full items-center justify-center overflow-x-clip border-b border-line bg-transparent"
      aria-hidden="true"
    >
      {/* Full-bleed seamless concentric arches + 3-stream infinite weave (2 full + 1 half-height) */}
      <svg
        className="block h-[350px] w-full min-w-[1040px]"
        viewBox="0 -90 1600 350"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <path
            id="doer-horizon-1"
            d="M -60 72 Q 400 32, 800 72 T 1660 72"
          />
          <path
            id="doer-horizon-2"
            d="M -60 132 Q 400 172, 800 132 T 1660 132"
          />
          <path
            id="doer-horizon-3"
            d="M -60 190 Q 400 168, 800 190 T 1660 190"
          />
        </defs>

        {/* Hidden single-phrase rulers for exact pixel wrap measurement */}
        <text
          ref={voiceMeasureRef}
          x="-9999"
          y="-9999"
          xmlSpace="preserve"
          className="font-sans text-[13.5px] font-semibold tracking-[0.015em]"
        >
          {VOICE_PHRASE}
        </text>
        <text
          ref={intentMeasureRef}
          x="-9999"
          y="-9999"
          xmlSpace="preserve"
          className="font-mono text-[12px] font-semibold tracking-[0.01em]"
        >
          {INTENT_PHRASE}
        </text>

        {/* Complete symmetrical architectural arches (never clipped at top) */}
        <path
          d="M 520 260 A 280 230 0 0 1 1080 260"
          stroke="rgba(191, 90, 43, 0.16)"
          strokeWidth="1.25"
        />
        <path
          d="M 430 260 A 370 280 0 0 1 1170 260"
          stroke="rgba(26, 23, 21, 0.08)"
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />
        <path
          d="M 330 260 A 470 330 0 0 1 1270 260"
          stroke="rgba(26, 23, 21, 0.06)"
          strokeWidth="1"
        />

        {/* Stream 1 — Full height (26px, Voice input drifting smoothly left) */}
        <use
          href="#doer-horizon-1"
          stroke="rgba(26, 23, 21, 0.06)"
          strokeWidth="26"
        />
        <use
          href="#doer-horizon-1"
          stroke="rgba(26, 23, 21, 0.15)"
          strokeWidth="1"
        />
        <text
          fill="rgba(26, 23, 21, 0.65)"
          xmlSpace="preserve"
          className="font-sans text-[13.5px] font-semibold tracking-[0.015em]"
        >
          <textPath
            ref={voicePathRef}
            href="#doer-horizon-1"
            startOffset="0px"
            dominantBaseline="central"
          >
            {VOICE_REPEATED}
          </textPath>
        </text>

        {/* Stream 2 — Full height (26px, Structured intent drifting smoothly right) */}
        <use
          href="#doer-horizon-2"
          stroke="rgba(191, 90, 43, 0.1)"
          strokeWidth="26"
        />
        <use
          href="#doer-horizon-2"
          stroke="rgba(191, 90, 43, 0.28)"
          strokeWidth="1"
        />
        <text
          fill="#9b431b"
          xmlSpace="preserve"
          className="font-mono text-[12px] font-semibold tracking-[0.01em]"
        >
          <textPath
            ref={intentPathRef}
            href="#doer-horizon-2"
            startOffset="-800px"
            dominantBaseline="central"
          >
            {INTENT_REPEATED}
          </textPath>
        </text>

        {/* Stream 3 — Exact half height (13px = half of 26px, continuous seamless pulse beam) */}
        <use
          href="#doer-horizon-3"
          stroke="rgba(46, 102, 80, 0.2)"
          strokeWidth="13"
        />
        <use
          href="#doer-horizon-3"
          stroke="#2E6650"
          strokeWidth="2.2"
          strokeDasharray="160 120"
          strokeLinecap="round"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-280"
            dur="4.5s"
            repeatCount="indefinite"
          />
        </use>
      </svg>
    </div>
  )
}
