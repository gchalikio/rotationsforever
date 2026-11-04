import { specKey, tierOf } from '../lib/specs'
import { iconUrl } from '../lib/spells'
import type { ClassData, RotationMode } from '../types'
import { DpsPanel } from './DpsPanel'
import { Opener } from './Opener'
import { PriorityList } from './PriorityList'
import { Panel } from './ui/Panel'
import { SegmentedControl } from './ui/SegmentedControl'
import { TipBox } from './ui/TipBox'

const MODES = [
  { value: 'single', label: 'Single target' },
  { value: 'aoe', label: 'AoE' },
] as const satisfies { value: RotationMode; label: string }[]

interface SpecViewProps {
  cls: ClassData
  specId: string
  mode: RotationMode
  onModeChange: (mode: RotationMode) => void
}

export const SpecView = ({ cls, specId, mode, onModeChange }: SpecViewProps) => {
  const spec = cls.specs[specId]
  if (!spec) return null
  const aoe = mode === 'aoe'
  const rotation = aoe ? spec.aoe : spec.single

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3.5">
        <img
          src={iconUrl(spec.icon)}
          alt=""
          className="size-14 rounded-md border-2 border-accent shadow-[0_0_0_2px_#000,0_0_14px_rgb(0_0_0/0.8)]"
        />
        <div>
          <h2 className="font-display text-[28px] leading-tight text-accent text-engraved">
            {spec.name} {cls.name}
          </h2>
          <div className="text-[13px] text-muted">
            {aoe ? 'AoE rotation' : 'Single-target rotation'} · level 60
          </div>
        </div>
        <SegmentedControl
          options={MODES}
          value={mode}
          onChange={onModeChange}
          size="sm"
          className="w-full sm:ml-auto sm:w-fit"
        />
      </div>

      <Opener steps={rotation.opener} />

      <div className="grid items-start gap-4 md:grid-cols-[1.25fr_1fr]">
        <PriorityList steps={rotation.priority} />
        <div className="grid gap-4">
          <TipBox
            title={aoe ? 'When to use it' : 'Before the pull'}
            tone="info"
            items={aoe ? [spec.aoe.when] : spec.prePull}
          />
          <TipBox title="Tricks" tone="tricks" items={rotation.tricks} />
          <TipBox title="Avoid" tone="avoid" items={rotation.avoid} />
        </div>
      </div>

      <Panel title="Talents & mechanics">
        <TipBox tone="rules" items={rotation.mechanics} />
      </Panel>

      {!aoe && <DpsPanel dps={spec.dps} communityTier={tierOf(specKey(cls.id, specId), 'dps')} />}
    </div>
  )
}
