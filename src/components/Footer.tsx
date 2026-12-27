import { GITHUB_URL, NAV_LINKS } from '../data/content'
import { BrandMark, DoerWordmark } from './BrandMark'
import { GitHubIcon } from './GitHubIcon'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-elevated pt-14">
      <div className="doer-container">
        <div className="mb-10 grid grid-cols-1 gap-8 min-[601px]:grid-cols-2 min-[921px]:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="inline-flex items-center text-ink transition-opacity hover:opacity-80"
              aria-label="Doer home"
            >
              <DoerWordmark size="lg" />
            </a>
            <p className="mt-3 max-w-[34ch] text-[0.9rem] text-ink-secondary">
              Stop switching. Start doing. A calm, voice-first desktop agent
              built for real work.
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 text-[0.76rem] font-semibold text-ink-muted">
              Product
            </h4>
            <ul className="flex flex-col gap-2 text-[0.9rem] text-ink-secondary">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-[0.76rem] font-semibold text-ink-muted">
              Developers
            </h4>
            <ul className="flex flex-col gap-2 text-[0.9rem] text-ink-secondary">
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub repository</span>
                </a>
              </li>
              <li>
                <a
                  href={`${GITHUB_URL}#readme`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  Setup guide
                </a>
              </li>
              <li>
                <a
                  href={`${GITHUB_URL}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  Report an issue
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-strong pt-6 text-[0.82rem] text-ink-muted">
          <span>
            © {CURRENT_YEAR} Doer · Built by{' '}
            <a
              href="https://github.com/amarjeetmaurya"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-ink transition-colors hover:text-accent"
            >
              Amarjeet Maurya
            </a>
          </span>
          <span>Voice &amp; reasoning powered by Sarvam AI</span>
        </div>
      </div>

      {/* Oversized low-opacity architectural watermark wordmark */}
      <div
        className="pointer-events-none mt-4 flex w-full justify-center overflow-hidden select-none"
        aria-hidden="true"
      >
        <span className="-mb-[0.18em] inline-flex items-baseline font-sans text-[clamp(6.5rem,24vw,19.5rem)] leading-[0.82] font-bold tracking-[-0.045em] text-ink/[0.055]">
          <BrandMark className="mr-[0.02em] inline-block h-[0.8em] w-[0.82em] shrink-0 translate-y-[0.055em]" />
          <span>oer</span>
        </span>
      </div>
    </footer>
  )
}
