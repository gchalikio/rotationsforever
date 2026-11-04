export type ClassId =
  'warrior' | 'paladin' | 'hunter' | 'rogue' | 'priest' | 'shaman' | 'mage' | 'warlock' | 'druid'

export type SpecKey = `${ClassId}/${string}`

export type Confidence = 'low' | 'medium' | 'high'

export interface PriorityStep {
  spell: string
  when: string
}

export interface Rotation {
  opener: string[]
  priority: PriorityStep[]
  mechanics: string[]
  tricks: string[]
  avoid: string[]
}

export interface AoeRotation extends Rotation {
  when: string
}

export interface DpsSource {
  name: string
  dps: number
}

export interface DpsEstimate {
  estimate: number
  low: number
  high: number
  confidence: Confidence
  sources: DpsSource[]
}

export interface Spec {
  name: string
  icon: string
  prePull: string[]
  single: Rotation
  aoe: AoeRotation
  dps: DpsEstimate
}

export interface ClassData {
  id: ClassId
  name: string
  color: string
  specs: Record<string, Spec>
}

export type Tier = 'S' | 'A' | 'B' | 'C' | 'D' | '?'

export type Role = 'dps' | 'heal' | 'tank'

export interface TierEntry {
  spec: SpecKey
  note: string
}

export interface TierRow {
  tier: Tier
  entries: TierEntry[]
}

export interface TierBoard {
  title: string
  note: string
  rows: TierRow[]
}

export type TierBoards = Record<Role, TierBoard>

export interface TierSource {
  name: string
  url: string
  note: string
}

export type View = 'rotations' | 'tiers'

export type RotationMode = 'single' | 'aoe'
