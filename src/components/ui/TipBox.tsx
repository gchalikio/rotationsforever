type Tone = 'info' | 'rules' | 'tricks' | 'avoid'

const TONES: Record<Tone, { text: string; marker: string; symbol: string }> = {
  info: { text: 'text-ink', marker: 'text-info text-[10px] top-1', symbol: '◆' },
  rules: { text: 'text-positive', marker: 'text-positive left-1', symbol: '•' },
  tricks: { text: 'text-gold', marker: 'text-gold text-xs top-0.5', symbol: '★' },
  avoid: { text: 'text-negative', marker: 'text-negative text-xs top-0.5', symbol: '✕' },
}

interface TipBoxProps {
  title?: string
  tone: Tone
  items: string[]
}

export const TipBox = ({ title, tone, items }: TipBoxProps) => {
  const t = TONES[tone]
  return (
    <div className="rounded-md border border-tooltip-edge bg-tooltip px-4 py-3.5 shadow-[inset_0_0_0_1px_#000,0_6px_16px_rgb(0_0_0/0.6)]">
      {title && <h3 className="mb-2 text-[15px] font-semibold text-white">{title}</h3>}
      <ul className="grid gap-[7px]">
        {items.map((item) => (
          <li key={item} className={`relative pl-[18px] text-sm ${t.text}`}>
            <span aria-hidden className={`absolute left-0 ${t.marker}`}>
              {t.symbol}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
