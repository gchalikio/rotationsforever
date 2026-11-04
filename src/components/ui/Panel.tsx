import type { ReactNode } from 'react'

interface PanelProps {
  title?: string
  className?: string
  children: ReactNode
}

export const Panel = ({ title, className = '', children }: PanelProps) => (
  <section className={`rounded-lg border border-edge px-[18px] py-4 stone-panel ${className}`}>
    {title && (
      <h3 className="mb-3 flex items-center gap-2.5 font-display text-[15px] tracking-[0.06em] text-gold after:h-px after:flex-1 after:bg-linear-to-r after:from-edge-strong after:to-transparent">
        {title}
      </h3>
    )}
    {children}
  </section>
)
