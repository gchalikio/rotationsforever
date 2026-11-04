import { warrior } from './warrior'
import { paladin } from './paladin'
import { hunter } from './hunter'
import { rogue } from './rogue'
import { priest } from './priest'
import { shaman } from './shaman'
import { mage } from './mage'
import { warlock } from './warlock'
import { druid } from './druid'
import type { ClassData, ClassId } from '../../types'

export const CLASSES: Record<ClassId, ClassData> = {
  warrior,
  paladin,
  hunter,
  rogue,
  priest,
  shaman,
  mage,
  warlock,
  druid,
}

export const CLASS_IDS = Object.keys(CLASSES) as ClassId[]
