export interface MockupStep {
  kind: 'user' | 'status' | 'step' | 'result'
  text: string
  meta?: string
  target?: 1 | 2 | 3
}

export interface MockupScene {
  id: 'email' | 'youtube' | 'terminal' | 'settings'
  workspace: number
  label: string
  shortTag: string
  windowTitle: string
  url: string
  command: string
  stats: string
  tier: string
  requiresApproval?: boolean
  approvalTitle?: string
  approvalDetail?: string
  steps: MockupStep[]
}

export const MOCKUP_SCENES: MockupScene[] = [
  {
    id: 'email',
    workspace: 1,
    label: 'Draft reply',
    shortTag: 'Browser',
    windowTitle: 'Inbox — Demo review',
    url: 'mail.workspace / inbox / demo',
    command: 'Draft a quick reply to Alex confirming tomorrow’s demo.',
    stats: '1 · 1.2k tok',
    tier: 'Tier 2 · Skill',
    requiresApproval: true,
    approvalTitle: 'Approval required · Send email',
    approvalDetail: 'To: alex@workspace.dev — “Yes, 3:00 PM works great!”',
    steps: [
      { kind: 'user', text: 'Draft a quick reply to Alex confirming tomorrow’s demo.' },
      { kind: 'status', text: 'Listening with Saaras · detected English', target: 1 },
      { kind: 'step', text: 'browser_click', meta: '[1] Open thread · Demo review', target: 1 },
      { kind: 'step', text: 'browser_type', meta: '[3] Draft reply into composer', target: 3 },
      { kind: 'result', text: 'Reply drafted and waiting for your approval to send.', meta: '2 steps · 1 call', target: 3 },
    ],
  },
  {
    id: 'youtube',
    workspace: 2,
    label: 'Browser',
    shortTag: 'Media',
    windowTitle: 'YouTube — Deep Focus Lo-Fi',
    url: 'youtube.com / watch?v=lofi-focus',
    command: 'YouTube khol ke deep focus lo-fi play karo.',
    stats: '1 · 780 tok',
    tier: 'Tier 1 · Fast-Path',
    steps: [
      { kind: 'user', text: 'YouTube khol ke deep focus lo-fi play karo.' },
      { kind: 'status', text: 'Switched to workspace 2 · YouTube tab active', target: 1 },
      { kind: 'step', text: 'browser_type', meta: '[1] Search “deep focus lofi beats”', target: 1 },
      { kind: 'step', text: 'browser_click', meta: '[2] Play “Midnight Focus — 3hr Mix”', target: 2 },
      { kind: 'result', text: 'Playing “Midnight Focus” on YouTube now.', meta: '2 steps · 1 call', target: 2 },
    ],
  },
  {
    id: 'terminal',
    workspace: 3,
    label: 'System check',
    shortTag: 'VS Code + Shell',
    windowTitle: 'Terminal — ~/workspace',
    url: 'konsole / ~/workspace',
    command: 'Check available disk space and git status.',
    stats: '1 · 640 tok',
    tier: 'Tier 1 · Shell',
    steps: [
      { kind: 'user', text: 'Check available disk space and git status.' },
      { kind: 'status', text: 'Switched to workspace 3 · Terminal ready', target: 1 },
      { kind: 'step', text: 'shell_exec', meta: 'allowlist · df -h /home && git status -s', target: 1 },
      { kind: 'result', text: 'You have 118 GB free, and your working tree is clean.', meta: '1 step · 1 call', target: 2 },
    ],
  },
  {
    id: 'settings',
    workspace: 4,
    label: 'Native app',
    shortTag: 'AT-SPI2',
    windowTitle: 'System Settings — Appearance',
    url: 'atspi / kcm_lookandfeel',
    command: 'Switch system appearance to dark mode.',
    stats: '1 · 480 tok',
    tier: 'AT-SPI2 · Wayland',
    steps: [
      { kind: 'user', text: 'Switch system appearance to dark mode.' },
      { kind: 'status', text: 'Switched to workspace 4 · Reading UI tree', target: 1 },
      { kind: 'step', text: 'atspi_invoke', meta: '[2] button “Dark theme”', target: 2 },
      { kind: 'result', text: 'Switched System Settings to dark mode.', meta: '1 step · 1 call', target: 2 },
    ],
  },
]
