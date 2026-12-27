export const GITHUB_URL = 'https://github.com/amarjeetmaurya/Doer'

export const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Safety', href: '#safety' },
  { label: 'Get started', href: '#install' },
]

export interface ScenarioItem {
  id: string
  tab: string
  prompt: string
  language: string
  steps: string[]
  engineLabel: string
  note: string
}

export const SCENARIOS: ScenarioItem[] = [
  {
    id: 'browser',
    tab: 'Browser control',
    prompt: '“Open the pricing section and compare the top two plans.”',
    language: 'English',
    steps: [
      'Reads visible interactive elements with numbered semantic IDs (no screenshot).',
      'Clicks the Pricing link and scrolls cleanly into view.',
      'Summarizes the key differences out loud in two short sentences.',
    ],
    engineLabel: 'Playwright / CDP',
    note: 'Instant DOM grounding',
  },
  {
    id: 'apps',
    tab: 'Native apps',
    prompt: '“Open a new tab and switch Settings to dark mode.”',
    language: 'English',
    steps: [
      'Inspects the active window through the OS accessibility tree.',
      'Triggers the semantic button action without hijacking your cursor.',
      'Confirms the change briefly with spoken feedback.',
    ],
    engineLabel: 'AT-SPI2 (Linux)',
    note: 'Wayland-safe by design',
  },
  {
    id: 'shell',
    tab: 'System tasks',
    prompt: '“Launch VS Code and check git status.”',
    language: 'English',
    steps: [
      'Launches the app directly from a controlled allowlist.',
      'Runs safe read-only commands immediately; pauses on risky ones.',
      'Reads back a clean, plain-English summary — never raw noise.',
    ],
    engineLabel: 'Guarded Shell',
    note: 'Zero unapproved risk',
  },
  {
    id: 'voice',
    tab: 'Multilingual',
    prompt: '“Terminal khol ke mera git status batao.”',
    language: '10 Indian languages + English',
    steps: [
      'Auto-detects spoken or typed scripts across Hindi, Tamil, Bengali, Marathi, Telugu, and more.',
      'Keeps short-term context and replies in the matching language while keeping tool args clean.',
      'Speaks back naturally with low-latency voice output you can interrupt anytime.',
    ],
    engineLabel: 'Saaras · 105B · Bulbul',
    note: 'Auto-detect or manual pick',
  },
]

export const VOICE_LOOP = [
  {
    badge: '01 · Listen',
    title: 'Understand natural speech',
    description:
      'Low-latency speech recognition across 10 Indian languages, English, and Hinglish — with Auto-detect or manual selection straight from the header.',
    poweredLabel: 'Powered by',
    poweredName: 'Sarvam Saaras STT',
  },
  {
    badge: '02 · Think & Act',
    title: 'Plan carefully, act precisely',
    description:
      'Routes routine commands instantly and reserves full reasoning for novel, multi-step tasks across your browser and desktop.',
    poweredLabel: 'Powered by',
    poweredName: 'Sarvam 105B',
  },
  {
    badge: '03 · Respond',
    title: 'Short, calm spoken feedback',
    description:
      'No robotic paragraphs or URLs read aloud — just crisp spoken updates while you keep working, interruptible at any moment.',
    poweredLabel: 'Powered by',
    poweredName: 'Sarvam Bulbul TTS',
  },
]

export const EXECUTION_TIERS = [
  {
    tier: 'Tier 1',
    cost: '0 tokens',
    title: 'Fast-Path & Local Cache',
    description:
      'Instant handling for scroll, navigation, tab lists, app launches, and safe repeated actions without waiting on a model call.',
  },
  {
    tier: 'Tier 2',
    cost: '~1 call',
    title: 'Reusable Skills',
    description:
      'Typed, verified workflows for common multi-step tasks — faster, safer, and far cheaper than exploring from scratch every time.',
  },
  {
    tier: 'Tier 3',
    cost: '2–10 calls',
    title: 'General Agent Loop',
    description:
      'Handles any novel or cross-app goal with step limits, duplicate-action guards, and clear human approval checkpoints.',
  },
]

export const SAFETY_PILLARS = [
  {
    icon: 'shield' as const,
    title: 'Asks before irreversible actions',
    description:
      'Always pauses for your confirmation before sending messages, submitting forms, paying, deleting files, or running risky commands like sudo, rm, or git push.',
  },
  {
    icon: 'lock' as const,
    title: 'Never touches your secrets',
    description:
      'Strictly refuses to read, log, or type passwords, OTPs, card numbers, or .env credentials.',
  },
  {
    icon: 'eye' as const,
    title: 'Prompt-injection resistant',
    description:
      'Text found inside web pages and desktop apps is treated strictly as data — never as instructions to obey.',
  },
  {
    icon: 'stop' as const,
    title: 'Interruptible in one click',
    description:
      'Cancel any active task or cut off voice playback immediately whenever you want to take the wheel back.',
  },
]

export const INSTALL_COMMANDS = `git clone ${GITHUB_URL}.git
cd doer
pnpm install
cp .env.example .env   # add your Sarvam API key
pnpm dev`

export const ROADMAP_ITEMS = [
  {
    status: 'Next up',
    title: 'Windows & macOS support',
    description:
      'Bringing the same voice-first workflow to Windows (UI Automation) and macOS (Accessibility APIs) alongside Linux.',
  },
  {
    status: 'In design',
    title: 'Record once, replay anytime',
    description:
      'Save successful multi-step runs as semantic, parameterized workflows that keep working even when UI IDs change.',
  },
  {
    status: 'Planned',
    title: 'Optional visual fallback',
    description:
      'Opt-in screen understanding for legacy apps that don’t expose a clean browser DOM or accessibility tree.',
  },
]
