import type { ReactNode } from 'react'

type Tone = 'positive' | 'caution' | 'negative' | 'gold'

const TONES: Record<Tone, string> = {
  positive: 'text-positive',
  caution: 'text-caution',
  negative: 'text-negative',
  gold: 'text-gold',
}

interface BadgeProps {
  tone: Tone
  children: ReactNode
}

export const Badge = ({ tone, children }: BadgeProps) => (
  <span
    className={`self-center rounded-full border border-current px-[9px] py-0.5 text-xs ${TONES[tone]}`}
  >
    {children}
  </span>
)
