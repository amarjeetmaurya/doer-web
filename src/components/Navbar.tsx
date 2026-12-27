import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { GITHUB_URL, NAV_LINKS } from '../data/content'
import { DoerWordmark } from './BrandMark'
import { GitHubIcon } from './GitHubIcon'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? 'px-4 pt-3 pb-1' : 'px-0 pt-0 pb-0'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'h-[58px] max-w-[1080px] rounded-full border border-line/80 bg-white/62 pl-5 pr-2.5 shadow-[0_10px_30px_-16px_rgba(26,23,21,0.22)] backdrop-blur-xl min-[921px]:pl-6 min-[921px]:pr-3'
            : 'h-[72px] max-w-[1260px] rounded-none border border-transparent bg-white/0 px-6 shadow-none backdrop-blur-none min-[921px]:px-8'
        }`}
      >
        <a
          href="#top"
          className="inline-flex items-center text-ink transition-opacity hover:opacity-80"
          aria-label="Doer home"
        >
          <DoerWordmark size="md" />
        </a>

        <nav
          className="hidden items-center gap-7 text-[0.88rem] font-medium text-ink-secondary min-[921px]:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden h-[38px] w-[38px] items-center justify-center rounded-full text-ink-secondary transition-colors duration-200 hover:bg-elevated hover:text-ink min-[921px]:inline-flex"
            aria-label="Doer on GitHub"
            title="GitHub"
          >
            <GitHubIcon size={22} />
          </a>
          <a href="#install" className="btn btn-primary btn-sm">
            <Download className="h-[15px] w-[15px]" aria-hidden="true" />
            <span>Get Doer</span>
          </a>
          <button
            type="button"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-line-strong bg-white/70 text-ink transition-colors hover:bg-elevated min-[921px]:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-[17px] w-[17px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[17px] w-[17px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className={`mx-auto mt-2 rounded-3xl border border-line bg-white/95 px-5 py-3 shadow-[0_14px_32px_-16px_rgba(26,23,21,0.22)] backdrop-blur-xl transition-all duration-300 min-[921px]:hidden ${
            scrolled ? 'max-w-[1080px]' : 'mx-4 max-w-[1260px]'
          }`}
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2.5 font-medium text-ink-secondary transition-colors hover:text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 py-2.5 font-medium text-ink-secondary transition-colors hover:text-ink"
              onClick={() => setMenuOpen(false)}
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
