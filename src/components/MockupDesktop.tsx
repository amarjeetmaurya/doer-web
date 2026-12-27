import {
  ArrowLeft,
  ArrowRight,
  Battery,
  Bell,
  Blocks,
  BugPlay,
  Captions,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleCheck,
  CircleX,
  Files,
  Folder,
  FolderOpen,
  GitBranch,
  HardDrive,
  Lock,
  Mail,
  Maximize2,
  Menu,
  Mic,
  Minus,
  Monitor,
  Moon,
  MoreHorizontal,
  Palette,
  Pause,
  Pin,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Share2,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Terminal,
  ThumbsDown,
  ThumbsUp,
  TriangleAlert,
  Volume2,
  Wifi,
  X,
} from 'lucide-react'
import { MOCKUP_SCENES, type MockupScene } from '../data/mockupScenes'

function VSCodeLogo({ className = 'h-[11px] w-[11px] shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M17.5 1.8 7.9 10.6 3.5 7.3 1.7 8.4l3.7 3.6-3.7 3.6 1.8 1.1 4.4-3.3 9.6 8.8 4.8-2.3V4.1l-4.8-2.3Zm0 5.3v9.8L11 12l6.5-4.9Z"
        fill="#007ACC"
      />
      <path d="M17.5 1.8 7.9 10.6l3.1 1.4 6.5-4.9V1.8Z" fill="#1F9CF0" />
      <path d="M17.5 22.2 7.9 13.4l3.1-1.4 6.5 4.9v5.3Z" fill="#0065A9" />
      <path d="M17.5 1.8v20.4l4.8-2.3V4.1l-4.8-2.3Z" fill="#24A0F5" />
    </svg>
  )
}

function FileBadge({ ext, color }: { ext: string; color: string }) {
  return (
    <span
      className="inline-flex w-[14px] shrink-0 items-center justify-center font-mono text-[6.5px] font-bold"
      style={{ color }}
      aria-hidden="true"
    >
      {ext}
    </span>
  )
}

function YouTubePane({
  activeTarget,
  stepIndex,
}: {
  activeTarget: 1 | 2 | 3
  stepIndex: number
}) {
  const isPlaying = stepIndex >= 3

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#0f0f0f] text-[#f1f1f1]">
      {/* Authentic YouTube Top Navbar */}
      <div className="flex h-[28px] shrink-0 items-center justify-between gap-2 border-b border-white/[0.06] bg-[#0f0f0f] px-3">
        <div className="flex items-center gap-2.5">
          <Menu className="h-[11px] w-[11px] text-[#d9d9d9]" />
          <div className="inline-flex items-center gap-1">
            <span className="inline-flex h-[13px] w-[19px] items-center justify-center rounded-[4px] bg-[#ff0033] text-white">
              <Play className="h-[7px] w-[7px] fill-current" />
            </span>
            <span className="font-sans text-[clamp(8px,0.76vw,11px)] font-bold tracking-[-0.03em] text-white">
              YouTube
            </span>
            <span className="-mt-1.5 text-[6px] text-[#aaa]">IN</span>
          </div>
        </div>

        {/* Centered Search Bar */}
        <div className="flex w-[42%] items-center gap-1.5">
          <div
            className={`flex flex-1 items-center overflow-hidden rounded-full border bg-[#121212] transition-all duration-300 ${
              activeTarget === 1
                ? 'border-[#e07645] shadow-[0_0_0_2px_rgba(224,118,69,0.28)]'
                : 'border-[#303030]'
            }`}
          >
            <span className="flex-1 truncate px-2.5 py-[2px] text-[clamp(6.5px,0.58vw,8.5px)] text-[#cfcfcf]">
              {stepIndex >= 2 ? 'deep focus lofi beats' : 'Search'}
            </span>
            <span className="border-l border-[#303030] bg-[#222222] px-2 py-[2.5px] text-[#d4d4d4]">
              <Search className="h-[8.5px] w-[8.5px]" />
            </span>
          </div>
          <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#222222] text-white">
            <Mic className="h-[8.5px] w-[8.5px]" />
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 text-[#e2e2e2]">
          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#222222] px-2 py-[2px] text-[8px] font-medium">
            <Plus className="h-[8px] w-[8px]" />
            Create
          </span>
          <Bell className="h-[10px] w-[10px] opacity-85" />
          <span className="inline-flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#bf5a2b] text-[7.5px] font-bold text-white">
            A
          </span>
        </div>
      </div>

      {/* Main Watch Layout */}
      <div className="grid min-h-0 flex-1 grid-cols-12 gap-3 p-3">
        {/* Video Player Column */}
        <div className="col-span-8 flex min-h-0 flex-col gap-2">
          {/* 16:9 Atmospheric Video Stage */}
          <div
            className={`relative aspect-video w-full overflow-hidden rounded-[10px] border transition-all duration-300 ${
              activeTarget === 2
                ? 'border-[#e07645] shadow-[0_0_0_2px_rgba(224,118,69,0.28)]'
                : 'border-white/[0.06]'
            }`}
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 32% 38%, rgba(196,120,96,0.42), transparent 65%), radial-gradient(ellipse 55% 60% at 75% 25%, rgba(88,108,158,0.34), transparent 65%), linear-gradient(180deg, #272b38 0%, #191c25 60%, #111319 100%)',
            }}
          >
            {/* Subtle atmospheric night rain/city mood */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-0.5 font-mono text-[clamp(6.5px,0.55vw,8px)] text-white/80 backdrop-blur-sm">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${isPlaying ? 'bg-[#ff0033]' : 'bg-[#999]'}`}
                />
                {isPlaying ? 'NOW PLAYING · 3:13:45 MIX' : 'READY TO PLAY'}
              </div>
              <div className="font-serif text-[clamp(14px,1.7vw,24px)] leading-tight text-white/95 italic">
                Midnight Focus — Deep Lo-Fi
              </div>
              <div className="mt-1 font-mono text-[clamp(6px,0.5vw,7.5px)] tracking-[0.14em] text-white/55 uppercase">
                calm beats for late-night coding
              </div>
            </div>

            {/* Bottom YouTube Player Scrubber & Controls */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 pt-4 pb-1.5">
              <div className="relative mb-1.5 h-[2.5px] w-full overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-[#ff0033] transition-all duration-1000"
                  style={{ width: isPlaying ? '48%' : '18%' }}
                />
              </div>
              <div className="flex items-center justify-between text-[clamp(6.5px,0.55vw,8px)] text-white/90">
                <div className="flex items-center gap-2">
                  <SkipBack className="h-[8.5px] w-[8.5px] fill-current opacity-85" />
                  {isPlaying ? (
                    <Pause className="h-[9.5px] w-[9.5px] fill-current" />
                  ) : (
                    <Play className="h-[9.5px] w-[9.5px] fill-current" />
                  )}
                  <SkipForward className="h-[8.5px] w-[8.5px] fill-current opacity-85" />
                  <Volume2 className="h-[9px] w-[9px] opacity-85" />
                  <span className="font-mono text-[0.9em] text-white/80">
                    {isPlaying ? '1:32:04 / 3:13:45' : '0:00 / 3:13:45'}
                  </span>
                </div>
                <div className="flex items-center gap-2 opacity-80">
                  <Captions className="h-[9px] w-[9px]" />
                  <Settings className="h-[8.5px] w-[8.5px]" />
                  <Maximize2 className="h-[8px] w-[8px]" />
                </div>
              </div>
            </div>
          </div>

          {/* Video Title & Channel Row */}
          <div className="text-left">
            <div className="truncate text-[clamp(8.5px,0.82vw,12px)] font-bold text-white">
              Midnight Focus — Deep Lo-Fi Beats for Flow State
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-[20px] w-[20px] items-center justify-center rounded-full bg-gradient-to-br from-[#3b4252] to-[#1e293b] text-[8px] font-bold text-white">
                  M
                </span>
                <div className="leading-[1.2]">
                  <div className="text-[clamp(7px,0.62vw,9px)] font-semibold text-white">
                    Midnight Radio
                  </div>
                  <div className="text-[clamp(6px,0.5vw,7.5px)] text-[#aaaaaa]">
                    48.2K subscribers
                  </div>
                </div>
                <span className="ml-1 rounded-full bg-white px-2.5 py-[2.5px] text-[clamp(6.5px,0.54vw,8px)] font-semibold text-[#0f0f0f]">
                  Subscribe
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[8px] font-medium text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#222222] px-2 py-[3px]">
                  <ThumbsUp className="h-[8px] w-[8px]" /> 5.9K
                  <span className="mx-0.5 h-2.5 w-px bg-white/15" />
                  <ThumbsDown className="h-[8px] w-[8px]" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#222222] px-2 py-[3px]">
                  <Share2 className="h-[8px] w-[8px]" /> Share
                </span>
                <span className="inline-flex items-center rounded-full bg-[#222222] p-1">
                  <MoreHorizontal className="h-[8px] w-[8px]" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Up-Next Sidebar */}
        <div className="col-span-4 flex min-h-0 flex-col gap-2 text-left">
          <div className="rounded-lg border border-white/[0.08] bg-[#181818] p-2">
            <div className="mb-0.5 text-[clamp(6.5px,0.54vw,8px)] font-semibold text-white">
              Up next · Focus Mix
            </div>
            <div className="truncate text-[clamp(6px,0.48vw,7.2px)] text-[#9b9b9b]">
              Autoplay queued · 12 ambient tracks
            </div>
          </div>

          {[
            {
              title: 'Rainy Tokyo Coffee Shop Ambience',
              channel: 'Quiet Desk',
              views: '412K views · 2mo ago',
              bg: 'from-[#2e3a4d] to-[#171c26]',
              dur: '2:14:08',
            },
            {
              title: 'Warm Synth Study Session',
              channel: 'Lo-Fi Room',
              views: '189K views · 5mo ago',
              bg: 'from-[#4d352e] to-[#1f1614]',
              dur: '1:48:20',
            },
            {
              title: 'Quiet Coding Instrumental Mix',
              channel: 'Night Shift',
              views: '920K views · 1y ago',
              bg: 'from-[#284238] to-[#141f1b]',
              dur: '3:02:11',
            },
          ].map((vid) => (
            <div key={vid.title} className="flex gap-1.5">
              <div
                className={`relative h-[38px] w-[62px] shrink-0 rounded-md bg-gradient-to-br ${vid.bg}`}
              >
                <span className="absolute right-0.5 bottom-0.5 rounded bg-black/80 px-1 font-mono text-[5.5px] text-white">
                  {vid.dur}
                </span>
              </div>
              <div className="min-w-0 leading-[1.28]">
                <div className="line-clamp-2 text-[clamp(6.5px,0.52vw,7.8px)] font-semibold text-[#f1f1f1]">
                  {vid.title}
                </div>
                <div className="truncate text-[clamp(5.8px,0.46vw,6.8px)] text-[#9e9e9e]">
                  {vid.channel}
                </div>
                <div className="truncate text-[clamp(5.5px,0.44vw,6.5px)] text-[#7f7f7f]">
                  {vid.views}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function VSCodePane({ activeTarget }: { activeTarget: 1 | 2 | 3 }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-[#2b2d34] bg-[#1e1e1e] text-[#cccccc]">
      <div className="flex h-[20px] shrink-0 items-center justify-between border-b border-[#2b2b2b] bg-[#181818] px-2 text-[clamp(6.5px,0.58vw,8.5px)] text-[#9d9d9d]">
        <div className="flex items-center gap-1.5">
          <VSCodeLogo className="h-[11px] w-[11px] shrink-0" />
          <span className="inline-flex gap-1.5 opacity-85">
            <span>File</span>
            <span>Edit</span>
            <span>Selection</span>
            <span className="opacity-65">···</span>
          </span>
          <span className="ml-0.5 inline-flex items-center gap-0.5 opacity-55">
            <ArrowLeft className="h-[8px] w-[8px]" />
            <ArrowRight className="h-[8px] w-[8px]" />
          </span>
        </div>

        <div className="flex w-[36%] items-center justify-center gap-1 rounded-[4px] border border-[#323232] bg-[#222222] px-2 py-[1px] text-[0.9em] text-[#a6a6a6]">
          <Search className="h-[8px] w-[8px] shrink-0 opacity-70" />
          <span className="truncate">my-workspace</span>
        </div>

        <div className="flex items-center gap-1.5 opacity-75">
          <Minus className="h-[8.5px] w-[8.5px]" />
          <span className="inline-block h-[7px] w-[7px] rounded-[1px] border border-current" />
          <X className="h-[8.5px] w-[8.5px]" />
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="flex w-[22px] shrink-0 flex-col items-center gap-2.5 border-r border-[#2b2b2b] bg-[#181818] py-2 text-[#858585]">
          <span className="relative flex w-full justify-center text-white">
            <span className="absolute left-0 h-full w-[1.5px] bg-[#0078d4]" />
            <Files className="h-[11px] w-[11px]" />
          </span>
          <Search className="h-[11px] w-[11px]" />
          <span className="relative">
            <GitBranch className="h-[11px] w-[11px]" />
            <span className="absolute -right-1 -bottom-0.5 rounded-full bg-[#0078d4] px-[2.5px] text-[5.5px] leading-[1.2] font-bold text-white">
              2
            </span>
          </span>
          <BugPlay className="h-[11px] w-[11px]" />
          <Blocks className="h-[11px] w-[11px]" />
          <Settings className="mt-auto h-[11px] w-[11px]" />
        </div>

        <div className="flex w-[25%] min-w-[92px] flex-col border-r border-[#2b2b2b] bg-[#181818] text-[8.5px]">
          <div className="px-2 py-1 text-[0.82em] font-semibold tracking-[0.08em] text-[#8d8d8d] uppercase">
            Explorer
          </div>
          <div className="flex items-center gap-0.5 px-1 py-[2px] text-[0.88em] font-semibold text-[#d4d4d4]">
            <ChevronDown className="h-[8px] w-[8px] opacity-80" />
            <span className="truncate uppercase">workspace</span>
          </div>
          <div className="flex flex-1 flex-col gap-[1px] px-1.5 text-[#bdbdbd]">
            <div className="flex items-center gap-1 rounded px-1 py-[1.5px]">
              <ChevronDown className="h-[7px] w-[7px] opacity-70" />
              <FolderOpen className="h-[8.5px] w-[8.5px] shrink-0 text-[#d4a359]" />
              <span className="truncate">src</span>
            </div>
            <div className="flex items-center gap-1 rounded px-2.5 py-[1.5px]">
              <ChevronDown className="h-[7px] w-[7px] opacity-70" />
              <FolderOpen className="h-[8.5px] w-[8.5px] shrink-0 text-[#72b58e]" />
              <span className="truncate">components</span>
            </div>
            <div className="flex items-center gap-1 rounded bg-[#2a2d2e] py-[1.5px] pr-1 pl-4 text-white">
              <FileBadge ext="TSX" color="#4fc1ff" />
              <span className="truncate">App.tsx</span>
            </div>
            <div className="flex items-center gap-1 rounded py-[1.5px] pr-1 pl-4">
              <FileBadge ext="TSX" color="#4fc1ff" />
              <span className="truncate">Hero.tsx</span>
            </div>
            <div className="flex items-center gap-1 rounded py-[1.5px] pr-1 pl-4">
              <FileBadge ext="CSS" color="#6c95eb" />
              <span className="truncate">globals.css</span>
            </div>
            <div className="flex items-center gap-1 rounded px-1 py-[1.5px]">
              <ChevronRight className="h-[7px] w-[7px] opacity-60" />
              <Folder className="h-[8.5px] w-[8.5px] shrink-0 text-[#858585]" />
              <span className="truncate">public</span>
            </div>
            <div className="flex items-center gap-1 rounded px-2 py-[1.5px]">
              <FileBadge ext="{ }" color="#e8c872" />
              <span className="truncate">package.json</span>
            </div>
            <div className="flex items-center gap-1 rounded px-2 py-[1.5px]">
              <FileBadge ext="TS" color="#3178c6" />
              <span className="truncate">vite.config.ts</span>
            </div>
            <div className="flex items-center gap-1 rounded px-2 py-[1.5px]">
              <FileBadge ext="MD" color="#9aa0a6" />
              <span className="truncate">README.md</span>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[20px] shrink-0 items-center border-b border-[#2b2b2b] bg-[#181818] text-[clamp(6.5px,0.56vw,8.5px)]">
            <div className="flex h-full items-center gap-1 border-t border-r border-t-[#0078d4] border-r-[#2b2b2b] bg-[#1e1e1e] px-2.5 text-white">
              <FileBadge ext="TSX" color="#4fc1ff" />
              <span>App.tsx</span>
              <X className="ml-0.5 h-[7px] w-[7px] opacity-60" />
            </div>
            <div className="flex h-full items-center gap-1 border-r border-[#2b2b2b] px-2.5 text-[#969696]">
              <FileBadge ext="TSX" color="#4fc1ff" />
              <span>Hero.tsx</span>
            </div>
            <div className="flex h-full items-center gap-1 border-r border-[#2b2b2b] px-2.5 text-[#969696]">
              <FileBadge ext="{ }" color="#e8c872" />
              <span>package.json</span>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden bg-[#1e1e1e] px-2 py-1.5 font-mono text-[clamp(6px,0.52vw,8px)] leading-[1.55]">
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">1</span>
              <span className="truncate"><span className="text-[#c586c0]">import</span> <span className="text-[#9cdcfe]">&#123; Navbar &#125;</span> <span className="text-[#c586c0]">from</span> <span className="text-[#ce9178]">&apos;./components/Navbar&apos;</span></span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">2</span>
              <span className="truncate"><span className="text-[#c586c0]">import</span> <span className="text-[#9cdcfe]">&#123; Hero &#125;</span> <span className="text-[#c586c0]">from</span> <span className="text-[#ce9178]">&apos;./components/Hero&apos;</span></span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">3</span>
              <span className="truncate"><span className="text-[#c586c0]">import</span> <span className="text-[#9cdcfe]">&#123; Showcase &#125;</span> <span className="text-[#c586c0]">from</span> <span className="text-[#ce9178]">&apos;./components/Showcase&apos;</span></span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">4</span>
              <span />
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">5</span>
              <span className="truncate"><span className="text-[#c586c0]">export function</span> <span className="text-[#dcdcaa]">App</span><span className="text-[#ffd700]">()</span> &#123;</span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">6</span>
              <span className="truncate pl-3"><span className="text-[#c586c0]">return</span> (</span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">7</span>
              <span className="truncate pl-6 text-[#808080]">&lt;<span className="text-[#569cd6]">main</span> <span className="text-[#9cdcfe]">className</span>=<span className="text-[#ce9178]">&quot;min-h-screen bg-white&quot;</span>&gt;</span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">8</span>
              <span className="truncate pl-9 text-[#808080]">&lt;<span className="text-[#4ec9b0]">Navbar</span> /&gt;</span>
            </div>
            <div className="flex gap-2 bg-white/[0.04] px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">9</span>
              <span className="truncate pl-9 text-[#808080]">&lt;<span className="text-[#4ec9b0]">Hero</span> /&gt;</span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">10</span>
              <span className="truncate pl-9 text-[#808080]">&lt;<span className="text-[#4ec9b0]">Showcase</span> /&gt;</span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">11</span>
              <span className="truncate pl-6 text-[#808080]">&lt;/<span className="text-[#569cd6]">main</span>&gt;</span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">12</span>
              <span className="truncate pl-3">)</span>
            </div>
            <div className="flex gap-2 px-1">
              <span className="w-3 shrink-0 text-right text-[#6e7681]">13</span>
              <span>&#125;</span>
            </div>
          </div>

          <div className="h-[34%] shrink-0 border-t border-[#2b2b2b] bg-[#181818] px-2.5 py-1.5 font-mono text-[clamp(6px,0.52vw,7.8px)]">
            <div className="mb-1 flex items-center gap-2.5 text-[0.88em] tracking-[0.04em] text-[#858585] uppercase">
              <span>Problems</span>
              <span>Output</span>
              <span className="border-b border-[#0078d4] pb-[1px] text-white">
                Terminal
              </span>
              <span>Ports</span>
            </div>
            <div className="space-y-0.5 leading-[1.45]">
              <div className="truncate text-[#d4d4d4]">
                <span className="text-[#4ec9b0]">workspace</span> on{' '}
                <span className="text-[#c586c0]">main</span> via{' '}
                <span className="text-[#6a9955]">node v22</span>{' '}
                <span className="text-[#9cdcfe]">› pnpm dev</span>
              </div>
              <div className="text-[#72d6a3]">
                ➜ Local: <span className="underline">http://localhost:5173/</span>
              </div>
              <div className="text-[#858585]">
                active target [{activeTarget}] · ready in 148ms
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[16px] shrink-0 items-center justify-between border-t border-[#2b2b2b] bg-[#181818] px-2 font-mono text-[clamp(5.8px,0.48vw,7.5px)] text-[#9d9d9d]">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-0.5 text-[#c7c7c7]">
            <GitBranch className="h-[7px] w-[7px]" />
            main
          </span>
          <span className="inline-flex items-center gap-1">
            <CircleX className="h-[7px] w-[7px] opacity-70" />0
            <TriangleAlert className="h-[7px] w-[7px] opacity-70" />0
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span>Ln 9, Col 14</span>
          <span>UTF-8</span>
          <span>TypeScript JSX</span>
          <span className="inline-flex items-center gap-0.5">
            <CircleCheck className="h-[7px] w-[7px] text-[#5fd19f]" />
            Prettier
          </span>
        </div>
      </div>
    </div>
  )
}

function TerminalPane({
  scene,
  activeTarget,
  stepIndex,
}: {
  scene: MockupScene
  activeTarget: 1 | 2 | 3
  stepIndex: number
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-[#2b2d34] bg-[#0f1115] font-mono text-[#d4d8e1]">
      <div className="flex h-[20px] shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#181a20] px-2 text-[clamp(6.5px,0.56vw,8.5px)] text-[#c8cdd6]">
        <span className="inline-flex items-center gap-1.5 opacity-80">
          <Terminal className="h-[9px] w-[9px] text-[#6ea8fe]" />
          <Pin className="h-[7.5px] w-[7.5px] opacity-65" />
        </span>
        <span className="truncate font-medium">~/workspace — fish</span>
        <span className="inline-flex items-center gap-1.5 opacity-70">
          <ChevronDown className="h-[9px] w-[9px]" />
          <ChevronUp className="h-[9px] w-[9px]" />
          <X className="h-[8.5px] w-[8.5px]" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2.5 text-[clamp(6px,0.54vw,8.2px)] leading-[1.55]">
        <div
          className={`rounded-md border px-2 py-1.5 transition-all duration-300 ${
            activeTarget === 1 && scene.id === 'terminal'
              ? 'border-[#e07645] bg-[#1b1613]'
              : 'border-white/[0.06] bg-[#14171d]'
          }`}
        >
          <div className="text-white">
            <span className="text-[#5fd19f]">amrzt@linux</span>{' '}
            <span className="text-[#6ea8fe]">~/workspace</span>{' '}
            <span className="text-[#f09567]">›</span> df -h /home
          </div>
          <div className="text-[#788090]">
            Size &nbsp;Used &nbsp;Avail &nbsp;Use% &nbsp;Mount
          </div>
          <div className="text-[#e6eaf2]">
            256G &nbsp;138G &nbsp;118G &nbsp;&nbsp;54% &nbsp;/home
          </div>
        </div>

        <div
          className={`rounded-md border px-2 py-1.5 transition-all duration-300 ${
            activeTarget === 2 && scene.id === 'terminal'
              ? 'border-[#e07645] bg-[#1b1613]'
              : 'border-white/[0.06] bg-[#14171d]'
          }`}
        >
          <div className="text-white">
            <span className="text-[#f09567]">›</span> git status -s
          </div>
          <div className="text-[#72d6a3]">
            {stepIndex >= 2
              ? '✓ On branch main · clean'
              : 'checking working tree…'}
          </div>
        </div>

        <div className="space-y-1 pt-1 text-[#8f96a4]">
          <div>
            <span className="text-[#6ea8fe]">[atspi]</span> KDE Plasma Wayland ready
          </div>
          <div>
            <span className="text-[#e0b965]">[guard]</span> approval rules active
          </div>
          <div>
            <span className="text-[#f09567]">[voice]</span> Saaras · 105B · Bulbul
          </div>
          <div className="text-[#b5bcc9]">
            <span className="text-[#5fd19f]">[tier]</span> {scene.tier}
          </div>
        </div>
      </div>

      <div className="flex h-[16px] shrink-0 items-center justify-between border-t border-white/[0.06] bg-[#15181e] px-2 text-[clamp(5.8px,0.48vw,7.5px)] text-[#7f8694]">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="h-[7px] w-[7px] text-[#f09567]" />
          agent connected
        </span>
        <span>auto · ready</span>
      </div>
    </div>
  )
}

function EmailBrowserPane({
  scene,
  activeTarget,
  stepIndex,
}: {
  scene: MockupScene
  activeTarget: 1 | 2 | 3
  stepIndex: number
}) {
  const ring = (id: 1 | 2 | 3) =>
    activeTarget === id
      ? 'ring-2 ring-[#e07645] border-[#e07645]/80'
      : 'border-white/[0.08]'

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-[#2b2d34] bg-[#1a1d24] text-[#d6d9e0]">
      <div className="flex h-[20px] shrink-0 items-center justify-between gap-1.5 border-b border-white/[0.06] bg-[#111318] px-2 text-[clamp(6.5px,0.56vw,8.2px)]">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-t-md bg-[#1a1d24] px-2 py-0.5 text-white">
            <Mail className="h-[8px] w-[8px] text-[#f09567]" />
            <span className="truncate">{scene.windowTitle}</span>
          </span>
          <Plus className="h-[8px] w-[8px] shrink-0 opacity-60" />
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 opacity-70">
          <ChevronDown className="h-[9px] w-[9px]" />
          <ChevronUp className="h-[9px] w-[9px]" />
          <X className="h-[8.5px] w-[8.5px]" />
        </span>
      </div>

      <div className="flex h-[22px] shrink-0 items-center gap-1.5 border-b border-white/[0.06] bg-[#161920] px-2 font-mono text-[clamp(6px,0.54vw,8px)] text-[#8b919d]">
        <RefreshCw className="h-[8px] w-[8px] opacity-70" />
        <div className="flex flex-1 items-center gap-1 truncate rounded-full border border-white/[0.08] bg-[#0f1116] px-2 py-[1.5px]">
          <Lock className="h-[7px] w-[7px] shrink-0 text-[#5fd19f]" />
          <span className="truncate">{scene.url}</span>
        </div>
        <span className="rounded bg-white/[0.07] px-1.5 py-[1px] text-[0.86em] text-[#c7ccd6]">
          CDP
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-3 text-left">
        <div className={`rounded-lg border bg-[#22262f] p-2.5 transition-all duration-300 ${ring(1)}`}>
          <div className="mb-1 flex items-center justify-between text-[clamp(7.5px,0.68vw,10px)]">
            <span className="font-semibold text-white">Alex Rivera · Demo review</span>
            <span className="rounded bg-[#e07645]/25 px-1.5 py-0.5 font-mono text-[0.8em] text-[#f6b18f]">[1]</span>
          </div>
          <p className="text-[clamp(7px,0.62vw,9px)] leading-[1.45] text-[#9ea5b2]">
            Are we still on for tomorrow at 3:00 PM? Happy to walk through the updated desktop flow.
          </p>
        </div>
        <div className={`mt-auto rounded-lg border bg-[#12141a] p-2.5 transition-all duration-300 ${ring(3)}`}>
          <div className="mb-1 flex items-center justify-between font-mono text-[clamp(6.8px,0.58vw,8.5px)]">
            <span className="text-[#f6b18f]">Drafted reply</span>
            <span className="rounded bg-[#e07645] px-1.5 py-0.5 text-white">[3]</span>
          </div>
          <p className="text-[clamp(7.5px,0.66vw,9.5px)] leading-[1.45] text-[#f1f3f7]">
            {stepIndex >= 3
              ? '“Yes, 3:00 PM tomorrow works great. Looking forward to walking through the demo!”'
              : 'Waiting for draft…'}
          </p>
        </div>
      </div>
    </div>
  )
}

function SettingsPane({
  activeTarget,
  stepIndex,
}: {
  activeTarget: 1 | 2 | 3
  stepIndex: number
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-[#2b2d34] bg-[#1a1d24] text-[#d6d9e0]">
      <div className="flex h-[20px] shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#13161c] px-2 text-[clamp(6.5px,0.56vw,8.5px)] text-[#c8cdd6]">
        <span className="inline-flex items-center gap-1.5 opacity-80">
          <SlidersHorizontal className="h-[8.5px] w-[8.5px] text-[#6ea8fe]" />
          <Pin className="h-[7.5px] w-[7.5px] opacity-65" />
        </span>
        <span className="font-medium">System Settings</span>
        <span className="inline-flex items-center gap-1.5 opacity-70">
          <ChevronDown className="h-[9px] w-[9px]" />
          <ChevronUp className="h-[9px] w-[9px]" />
          <X className="h-[8.5px] w-[8.5px]" />
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[30%_1fr]">
        <div className="space-y-1 border-r border-white/[0.06] bg-[#14171d] p-2 text-[clamp(6.5px,0.56vw,8.5px)] text-[#9ea5b2]">
          <div className="flex items-center gap-1.5 rounded bg-white/10 px-1.5 py-1 text-white">
            <Palette className="h-[8.5px] w-[8.5px]" /> Appearance
          </div>
          <div className="flex items-center gap-1.5 px-1.5 py-1">
            <Monitor className="h-[8.5px] w-[8.5px]" /> Display
          </div>
          <div className="flex items-center gap-1.5 px-1.5 py-1">
            <HardDrive className="h-[8.5px] w-[8.5px]" /> Storage
          </div>
        </div>
        <div className="flex flex-col gap-2.5 p-3 text-left">
          <div
            className={`rounded-lg border bg-[#22262f] p-2.5 text-[clamp(7.5px,0.66vw,9.5px)] ${
              activeTarget === 1 ? 'border-[#e07645]' : 'border-white/[0.07]'
            }`}
          >
            <strong className="text-white">Color Theme</strong>
            <div className="text-[0.88em] text-[#9ea5b2]">
              Select window appearance via semantic button
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'System', icon: Monitor },
              { id: 'Dark', icon: Moon },
              { id: 'Light', icon: Sun },
            ].map(({ id, icon: Icon }) => {
              const on = id === 'Dark' && stepIndex >= 2
              return (
                <div
                  key={id}
                  className={`flex flex-col items-center gap-1 rounded-lg border p-2.5 text-[clamp(7px,0.62vw,9px)] font-semibold transition-all duration-300 ${
                    on
                      ? 'border-[#e07645] bg-[#e07645]/20 text-white'
                      : id === 'Dark' && activeTarget === 2
                        ? 'border-[#e07645]/70 bg-[#14171c] text-white'
                        : 'border-white/[0.08] bg-[#22262f] text-[#9ea5b2]'
                  }`}
                >
                  <Icon className="h-[11px] w-[11px]" />
                  {id}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export function MockupDesktop({
  scene,
  activeTarget,
  stepIndex,
}: {
  scene: MockupScene
  activeTarget: 1 | 2 | 3
  stepIndex: number
}) {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0f1116]">
      {/* Top OS Bar with live Virtual Workspace Switcher (1 · 2 · 3 · 4) */}
      <div className="flex h-[4.8%] min-h-[22px] shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#0b0d11] px-3 text-[clamp(6.8px,0.6vw,9px)] text-[#9aa0ab]">
        <div className="flex items-center gap-2 font-medium">
          <div className="inline-flex items-center gap-1" aria-label="Workspaces">
            {MOCKUP_SCENES.map((ws) => (
              <span
                key={ws.id}
                className={`inline-flex h-[13px] items-center justify-center rounded-full font-mono text-[6.5px] font-bold transition-all duration-300 ${
                  ws.workspace === scene.workspace
                    ? 'w-[18px] bg-[#e07645] text-white'
                    : 'w-[13px] bg-white/10 text-[#9aa0ab]'
                }`}
              >
                {ws.workspace}
              </span>
            ))}
          </div>
          <span className="text-[#e5e9f0]">
            Workspace {scene.workspace} · {scene.label}
          </span>
        </div>
        <div className="flex items-center gap-2.5 font-mono">
          <Pin className="h-[9px] w-[9px] opacity-60" />
          <Wifi className="h-[9px] w-[9px] opacity-75" />
          <Battery className="h-[10px] w-[10px] opacity-75" />
          <span>10:24 AM</span>
        </div>
      </div>

      {/* Animated Workspace Stage — slides smoothly when switching workspaces */}
      <div
        key={scene.id}
        className="relative min-h-0 flex-1 animate-workspace-in"
      >
        {scene.id === 'youtube' ? (
          <YouTubePane activeTarget={activeTarget} stepIndex={stepIndex} />
        ) : (
          <div className="grid h-full grid-cols-12 gap-2 p-2">
            <div className="col-span-7 min-h-0">
              {scene.id === 'email' ? (
                <EmailBrowserPane
                  scene={scene}
                  activeTarget={activeTarget}
                  stepIndex={stepIndex}
                />
              ) : scene.id === 'settings' ? (
                <SettingsPane
                  activeTarget={activeTarget}
                  stepIndex={stepIndex}
                />
              ) : (
                <VSCodePane activeTarget={activeTarget} />
              )}
            </div>
            <div className="col-span-5 min-h-0">
              {scene.id === 'terminal' ? (
                <TerminalPane
                  scene={scene}
                  activeTarget={activeTarget}
                  stepIndex={stepIndex}
                />
              ) : (
                <VSCodePane activeTarget={activeTarget} />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Soft dark scrim so the floating pure-black Doer window reads effortlessly */}
      <div className="pointer-events-none absolute inset-0 bg-black/22" />
    </div>
  )
}
