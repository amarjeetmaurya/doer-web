export function BrandMark({
  className = 'h-6 w-6 shrink-0',
}: {
  className?: string
}) {
  return (
    <svg
      className={className}
      viewBox="10 10 118 116"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 12 H70 C103 12 126 35 126 68 C126 101 103 124 70 124 H12 L22 109 H70 C94 109 111 92 111 68 C111 44 94 27 70 27 H12 Z" />
      <path d="M12 34 H70 C91 34 104 48 104 68 C104 88 91 102 70 102 H23 L33 87 H70 C82 87 89 80 89 68 C89 56 82 49 70 49 H12 Z" />
      <path d="M12 56 H70 C82 56 91 64 91 75 C91 84 86 91 77 94 C84 85 82 76 77 70 C74 67 70 65 64 65 H12 Z" />
    </svg>
  )
}

const WORDMARK_SIZES = {
  sm: 'text-[1.15rem]',
  md: 'text-[1.52rem]',
  lg: 'text-[1.78rem]',
} as const

export function DoerWordmark({
  size = 'md',
}: {
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <span
      className={`inline-flex items-baseline font-sans leading-none font-bold tracking-[-0.04em] text-current select-none ${WORDMARK_SIZES[size]}`}
    >
      <BrandMark className="mr-[0.015em] inline-block h-[0.82em] w-[0.84em] shrink-0 translate-y-[0.055em]" />
      <span className="inline-block tracking-[-0.035em]">oer</span>
    </span>
  )
}
