import { MonitorSmartphone, ScanEye, Sparkles, Workflow } from 'lucide-react'
import { ROADMAP_ITEMS } from '../data/content'

const ROADMAP_ICONS = [
  <MonitorSmartphone key="os" className="h-[18px] w-[18px]" aria-hidden="true" />,
  <Workflow key="wf" className="h-[18px] w-[18px]" aria-hidden="true" />,
  <ScanEye key="vis" className="h-[18px] w-[18px]" aria-hidden="true" />,
]

export function Roadmap() {
  return (
    <section className="py-[clamp(4.5rem,7.5vw,7rem)]">
      <div className="doer-container">
        <div className="mb-12 max-w-[680px]">
          <p className="eyebrow">
            <span className="h-px w-[18px] bg-accent" aria-hidden="true" />
            What’s next
          </p>
          <h2 className="mb-4 font-sans text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.12] font-semibold tracking-[-0.032em] text-ink">
            Designed to grow with your{' '}
            <span className="inline-flex items-center gap-2 rounded-full bg-brass-soft px-3.5 py-0.5 align-middle text-[0.9em] text-brass">
              <Sparkles className="h-[0.7em] w-[0.7em]" aria-hidden="true" />
              desktop
            </span>
            .
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 min-[921px]:grid-cols-3">
          {ROADMAP_ITEMS.map((item, idx) => (
            <article
              key={item.title}
              className="flex flex-col rounded-3xl border border-line bg-elevated/65 p-7 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
            >
              <div className="mb-5 flex items-center justify-between gap-2">
                <span className="font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-brass uppercase">
                  {item.status}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-[0_1px_3px_rgba(26,23,21,0.08)]">
                  {ROADMAP_ICONS[idx]}
                </span>
              </div>
              <h3 className="mb-2 text-[1.1rem] font-semibold tracking-[-0.015em] text-ink">
                {item.title}
              </h3>
              <p className="text-[0.92rem] leading-[1.58] text-ink-secondary">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
