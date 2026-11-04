import { iconUrl } from '../lib/spells'
import type { ClassData } from '../types'

interface SpecTabsProps {
  cls: ClassData
  value: string
  onChange: (spec: string) => void
}

export const SpecTabs = ({ cls, value, onChange }: SpecTabsProps) => (
  <nav role="tablist" className="mb-6 flex flex-wrap justify-center gap-2">
    {Object.entries(cls.specs).map(([id, spec]) => {
      const active = id === value
      return (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(id)}
          className={`flex cursor-pointer items-center gap-2 rounded-md border py-[5px] pr-3.5 pl-[5px] font-display text-sm font-semibold bevel ${
            active
              ? 'border-gold-soft text-gold stone-button-active'
              : 'border-edge-strong text-muted stone-button'
          }`}
        >
          <img src={iconUrl(spec.icon)} alt="" className="size-7 rounded border border-black" />
          {spec.name}
        </button>
      )
    })}
  </nav>
)
