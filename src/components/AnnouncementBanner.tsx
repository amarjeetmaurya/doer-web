import { useState } from 'react'
import { X } from 'lucide-react'
import { GITHUB_URL } from '../data/content'

export function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div
      className="relative border-b border-line bg-elevated/75 px-10 py-2 text-center text-[0.78rem] text-ink-secondary min-[640px]:text-[0.81rem]"
      role="status"
    >
      <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-center gap-x-2 gap-y-0.5 leading-[1.45]">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          aria-hidden="true"
        />
        <span>
          <strong className="font-semibold text-ink">Early development:</strong>{' '}
          some features shown are still rolling out.
        </span>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-ink underline decoration-line-strong underline-offset-3 transition-colors hover:text-accent hover:decoration-accent"
        >
          Follow progress
        </a>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss notice"
        className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-ink/8 hover:text-ink min-[640px]:right-4"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
