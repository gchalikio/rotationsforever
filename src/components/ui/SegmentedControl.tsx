interface Option<T extends string> {
  value: T
  label: string
}

interface SegmentedControlProps<T extends string> {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  size?: 'sm' | 'md'
  className?: string
}

export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  className = '',
}: SegmentedControlProps<T>) => (
  <div
    role="tablist"
    className={`flex w-fit overflow-hidden rounded-md border border-edge-strong shadow-[0_2px_6px_rgb(0_0_0/0.6)] ${className}`}
  >
    {options.map((o) => {
      const active = o.value === value
      return (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(o.value)}
          className={`flex-1 cursor-pointer border-edge-strong font-display font-bold tracking-[0.04em] whitespace-nowrap not-first:border-l ${
            size === 'sm' ? 'px-3.5 py-2 text-[13px]' : 'px-[22px] py-[9px] text-sm'
          } ${active ? 'text-gold stone-button-active' : 'text-muted stone-button'}`}
        >
          {o.label}
        </button>
      )
    })}
  </div>
)
