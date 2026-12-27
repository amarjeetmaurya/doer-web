import { useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'
import { GITHUB_URL, INSTALL_COMMANDS } from '../data/content'
import { GitHubIcon } from './GitHubIcon'

type PlatformTab = 'linux' | 'windows' | 'macos'

export function InstallSection() {
  const [platform, setPlatform] = useState<PlatformTab>('linux')
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMANDS)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="install" className="py-[clamp(4.5rem,7.5vw,7rem)]">
      <div className="doer-container">
        <div className="mx-auto mb-12 max-w-[680px] text-center">
          <p className="eyebrow justify-center">Get started</p>
          <h2 className="mb-4 font-sans text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.12] font-semibold tracking-[-0.032em] text-ink">
            Start on{' '}
            <span className="inline-flex items-center gap-2 rounded-full bg-elevated px-3.5 py-0.5 align-middle text-[0.9em] text-ink">
              <Terminal className="h-[0.7em] w-[0.7em] text-accent" aria-hidden="true" />
              Linux
            </span>
            . Built for everywhere.
          </h2>
          <p className="mx-auto max-w-[56ch] text-[1.02rem] leading-[1.6] text-ink-secondary">
            Run Doer locally in minutes on Linux today. Windows and macOS
            support are actively next on our roadmap.
          </p>
        </div>

        {/* Thick clean bezel matching Hero mockup, Video frame & 3-tier engine */}
        <div className="rounded-[26px] border border-line-strong bg-elevated p-2 shadow-[0_28px_64px_-36px_rgba(26,23,21,0.28)] min-[761px]:rounded-[30px] min-[761px]:p-3">
          <div className="overflow-hidden rounded-[20px] border border-line bg-white p-4 min-[520px]:p-6 min-[761px]:rounded-[22px] min-[761px]:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div
                className="grid w-full grid-cols-3 gap-1 rounded-full border border-line bg-elevated p-1 min-[520px]:inline-flex min-[520px]:w-auto min-[520px]:gap-1.5 min-[520px]:p-1.5"
                role="tablist"
                aria-label="Operating system"
              >
                {(['linux', 'windows', 'macos'] as const).map((os) => {
                  const isActive = platform === os
                  return (
                    <button
                      key={os}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2 py-1.5 text-[0.76rem] font-semibold transition-colors duration-200 min-[520px]:gap-2 min-[520px]:px-4 min-[520px]:text-[0.84rem] ${
                        isActive
                          ? 'border-line-strong bg-white text-ink shadow-[0_1px_3px_rgba(26,23,21,0.08)]'
                          : 'border-transparent bg-transparent text-ink-secondary hover:text-ink'
                      }`}
                      onClick={() => setPlatform(os)}
                    >
                      {os === 'linux'
                        ? 'Linux'
                        : os === 'windows'
                          ? 'Windows'
                          : 'macOS'}
                      <span
                        className={`hidden font-mono text-[0.65rem] font-medium min-[420px]:inline ${
                          os === 'linux' ? 'text-sage' : 'text-ink-muted'
                        }`}
                      >
                        {os === 'linux' ? 'Now' : 'Soon'}
                      </span>
                    </button>
                  )
                })}
              </div>

              {platform === 'linux' && (
                <span className="font-mono text-[0.72rem] text-ink-muted">
                  KDE Plasma / Wayland tested
                </span>
              )}
            </div>

            {platform === 'linux' ? (
              <>
                <div className="overflow-hidden rounded-2xl border border-[#24201c] bg-[#11100f] text-white">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#1a1816] px-4 py-2.5 font-mono text-[0.72rem] text-[#b8aea3]">
                    <span className="inline-flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 text-[#f09567]" aria-hidden="true" />
                      bash · quickstart
                    </span>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[0.72rem] font-medium text-white transition-colors hover:border-accent hover:bg-accent"
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="m-0 overflow-x-auto px-5 py-5 font-mono text-[0.85rem] leading-[1.78] text-[#f3ede4]">
                    <code>
                      <span className="text-[#8e857b]">
                        # Clone &amp; launch Doer locally
                      </span>
                      {'\n'}
                      {INSTALL_COMMANDS}
                    </code>
                  </pre>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[0.86rem] text-ink-secondary">
                  <span>
                    Requires Node, pnpm &amp; system AT-SPI2 bindings.
                  </span>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <GitHubIcon size={15} />
                    <span>View source on GitHub</span>
                  </a>
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-line-strong bg-elevated/45 px-6 py-10 text-center">
                <h3 className="mb-2 font-sans text-[1.45rem] font-semibold tracking-[-0.02em] text-ink">
                  Doer for {platform === 'windows' ? 'Windows' : 'macOS'} is on
                  the way
                </h3>
                <p className="mx-auto mb-6 max-w-[48ch] text-[0.94rem] text-ink-secondary">
                  We’re building native{' '}
                  {platform === 'windows'
                    ? 'UI Automation'
                    : 'macOS Accessibility'}{' '}
                  integration so you get the same fast, screenshot-free control
                  without compromising privacy or safety.
                </p>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <GitHubIcon size={15} />
                  <span>Follow progress on GitHub</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
