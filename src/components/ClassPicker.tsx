import { CLASS_IDS, CLASSES } from '../data/classes'
import { classIconUrl } from '../lib/spells'
import type { ClassId } from '../types'

interface ClassPickerProps {
  value: ClassId
  onChange: (cls: ClassId) => void
}

export const ClassPicker = ({ value, onChange }: ClassPickerProps) => (
  <nav role="tablist" className="my-4 flex flex-wrap justify-center gap-2.5">
    {CLASS_IDS.map((id) => {
      const cls = CLASSES[id]
      const active = id === value
      return (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(id)}
          style={{ '--class-color': cls.color }}
          className={`group grid cursor-pointer justify-items-center gap-1 font-display text-[11px] font-semibold tracking-[0.05em] ${
            active ? 'text-accent' : 'text-muted'
          }`}
        >
          <img
            src={classIconUrl(id)}
            alt=""
            className={`size-[52px] rounded-full border-2 transition group-hover:-translate-y-0.5 group-hover:filter-none ${
              active
                ? 'border-accent shadow-[0_0_0_2px_#000,0_0_16px_var(--class-color)]'
                : 'border-edge-strong shadow-[0_0_0_2px_#000,0_3px_8px_rgb(0_0_0/0.7)] brightness-75 grayscale-[0.65]'
            }`}
          />
          {cls.name}
        </button>
      )
    })}
  </nav>
)
