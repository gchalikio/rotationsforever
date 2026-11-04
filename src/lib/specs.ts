import { CLASSES } from '../data/classes'
import { TIERS } from '../data/tiers'
import type { ClassData, ClassId, Role, Spec, SpecKey, Tier } from '../types'

export const specKey = (cls: ClassId, spec: string): SpecKey => `${cls}/${spec}`

export const resolveSpec = (key: SpecKey): { cls: ClassData; spec: Spec; specId: string } => {
  const [clsId, specId = ''] = key.split('/') as [ClassId, string]
  const cls = CLASSES[clsId]
  const spec = cls.specs[specId]
  if (!spec) throw new Error(`Unknown spec ${key}`)
  return { cls, spec, specId }
}

export const firstSpecId = (cls: ClassId): string => Object.keys(CLASSES[cls].specs)[0] ?? ''

export const tierOf = (key: SpecKey, role: Role): Tier | null =>
  TIERS[role].rows.find((row) => row.entries.some((e) => e.spec === key))?.tier ?? null

export const MAX_DPS = Math.max(
  ...Object.values(CLASSES).flatMap((c) => Object.values(c.specs).map((s) => s.dps.high)),
)
