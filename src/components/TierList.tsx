import { TIER_SOURCES, TIERS } from '../data/tiers'
import { resolveSpec } from '../lib/specs'
import { iconUrl } from '../lib/spells'
import type { Role, SpecKey, Tier, TierEntry } from '../types'
import { Panel } from './ui/Panel'
import { SegmentedControl } from './ui/SegmentedControl'

const ROLES = [
  { value: 'dps', label: 'DPS' },
  { value: 'heal', label: 'Healers' },
  { value: 'tank', label: 'Tanks' },
] as const satisfies { value: Role; label: string }[]

const TIER_BG: Record<Tier, string> = {
  S: 'bg-tier-s',
  A: 'bg-tier-a',
  B: 'bg-tier-b',
  C: 'bg-tier-c',
  D: 'bg-tier-d',
  '?': 'bg-tier-unknown',
}

interface TierChipProps {
  entry: TierEntry
  showDps: boolean
  onOpen: (key: SpecKey) => void
}

const TierChip = ({ entry, showDps, onOpen }: TierChipProps) => {
  const { cls, spec } = resolveSpec(entry.spec)
  return (
    <button
      type="button"
      title={entry.note}
      onClick={() => onOpen(entry.spec)}
      style={{ '--class-color': cls.color }}
      className="grid w-full cursor-pointer grid-cols-[40px_1fr] items-center gap-x-2.5 rounded-md border border-l-[3px] border-tooltip-edge border-l-accent bg-tooltip px-2.5 py-2 text-left hover:border-accent sm:w-[250px]"
    >
      <img
        src={iconUrl(spec.icon)}
        alt=""
        className="row-span-3 size-10 rounded border border-black"
      />
      <span className="text-sm font-semibold text-accent">
        {spec.name} {cls.name}
      </span>
      <span className="text-xs leading-snug text-muted">{entry.note}</span>
      {showDps && <span className="text-[11.5px] text-faint">math ≈ {spec.dps.estimate}</span>}
    </button>
  )
}

interface TierListProps {
  role: Role
  onRoleChange: (role: Role) => void
  onOpenSpec: (key: SpecKey) => void
}

export const TierList = ({ role, onRoleChange, onOpenSpec }: TierListProps) => {
  const board = TIERS[role]
  return (
    <div>
      <SegmentedControl
        options={ROLES}
        value={role}
        onChange={onRoleChange}
        className="mx-auto mb-3"
      />
      <p className="mx-auto mb-4 max-w-[720px] text-center text-[13.5px] text-muted">
        {board.note}
      </p>

      <div className="grid gap-2">
        {board.rows.map((row) => (
          <div key={row.tier} className="grid grid-cols-[40px_1fr] gap-2 sm:grid-cols-[56px_1fr]">
            <div
              className={`grid place-items-center rounded-md font-display text-[26px] font-bold text-[#111] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.4),0_2px_5px_rgb(0_0_0/0.6)] ${TIER_BG[row.tier]}`}
            >
              {row.tier}
            </div>
            <div className="flex min-h-16 flex-wrap gap-2 rounded-md border border-edge p-2 stone-panel">
              {row.entries.map((entry) => (
                <TierChip
                  key={entry.spec}
                  entry={entry}
                  showDps={role === 'dps'}
                  onOpen={onOpenSpec}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <Panel title="Sources" className="mt-4">
        <ul className="grid gap-1.5">
          {TIER_SOURCES.map((s) => (
            <li key={s.url} className="flex flex-wrap justify-between gap-3 text-sm">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-soft hover:underline"
              >
                {s.name}
              </a>
              <span className="text-[12.5px] text-faint">{s.note}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
