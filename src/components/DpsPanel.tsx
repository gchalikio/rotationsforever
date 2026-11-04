import { MAX_DPS } from '../lib/specs'
import type { Confidence, DpsEstimate, Tier } from '../types'
import { ActionButton } from './ui/ActionButton'
import { Badge } from './ui/Badge'
import { Panel } from './ui/Panel'

const CONFIDENCE_TONE = {
  high: 'positive',
  medium: 'caution',
  low: 'negative',
} as const satisfies Record<Confidence, string>

const pct = (x: number) => `${((100 * x) / MAX_DPS).toFixed(1)}%`

interface DpsPanelProps {
  dps: DpsEstimate
  communityTier: Tier | null
}

export const DpsPanel = ({ dps, communityTier }: DpsPanelProps) => (
  <Panel title="Expected DPS">
    <div className="flex flex-wrap items-baseline gap-2.5">
      <span className="font-display text-[40px] leading-none font-bold text-white text-engraved">
        {dps.estimate}
      </span>
      <span className="font-display text-sm font-semibold text-muted">DPS</span>
      <Badge tone={CONFIDENCE_TONE[dps.confidence]}>{dps.confidence} confidence</Badge>
      {communityTier && <Badge tone="gold">Community tier {communityTier}</Badge>}
    </div>

    <div className="relative mt-3.5 mb-1 h-2 rounded bg-black/50 shadow-[inset_0_0_0_1px_#000]">
      <div
        className="absolute inset-y-0 rounded bg-linear-to-r from-[#6b4f12] to-accent opacity-85"
        style={{ left: pct(dps.low), width: `calc(${pct(dps.high)} - ${pct(dps.low)})` }}
      />
      <div
        className="absolute -top-1 -ml-0.5 h-4 w-1 rounded-sm bg-white shadow-[0_0_6px_var(--class-color)]"
        style={{ left: pct(dps.estimate) }}
      />
    </div>
    <div className="text-xs text-faint">
      range {dps.low}–{dps.high}
    </div>

    <ul className="mt-3 grid gap-1.5">
      {dps.sources.map((s) => (
        <li key={s.name} className="flex items-center gap-2.5">
          <ActionButton spell={s.name} size="sm" />
          <span className="flex-1">{s.name}</span>
          <b className="text-white tabular-nums">{s.dps}</b>
        </li>
      ))}
    </ul>

    <p className="mt-3 text-[12.5px] text-faint">
      Math estimate from the spells' numbers: Tier 1 gear, solo, no buffs or consumables, against an
      armoured level-60 target for 60 s. Community sims with raid buffs and better gear show much
      higher numbers — use this to compare specs, not to predict your meter.
    </p>
  </Panel>
)
