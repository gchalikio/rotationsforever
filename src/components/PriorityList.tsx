import type { PriorityStep } from '../types'
import { Panel } from './ui/Panel'
import { SpellIcons } from './ui/SpellIcons'

interface PriorityListProps {
  steps: PriorityStep[]
}

export const PriorityList = ({ steps }: PriorityListProps) => (
  <Panel title="Priority">
    <ol className="grid gap-1.5">
      {steps.map((step, i) => (
        <li
          key={`${step.spell}-${i}`}
          className={`flex items-center gap-3 rounded-md border px-2.5 py-[7px] ${
            i === 0 ? 'border-gold/35 bg-gold/6' : 'border-white/4 bg-black/28'
          }`}
        >
          <span className="w-4 flex-none text-center font-display text-[13px] font-bold text-gold-soft">
            {i + 1}
          </span>
          <SpellIcons text={step.spell} fallbackText={step.when} size="sm" />
          <div className="min-w-0">
            <div className="font-semibold text-white">{step.spell}</div>
            <div className="text-[13.5px] text-muted">{step.when}</div>
          </div>
        </li>
      ))}
    </ol>
  </Panel>
)
