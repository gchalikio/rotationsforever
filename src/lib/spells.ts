import { SPELL_ICONS } from '../data/spellIcons'
import type { ClassId } from '../types'

const ICON_BASE = 'https://wow.zamimg.com/images/wow/icons/large/'
const FALLBACK_ICON = 'inv_misc_questionmark'

const NAMES_LONGEST_FIRST = Object.keys(SPELL_ICONS).sort((a, b) => b.length - a.length)

export const iconUrl = (icon: string) => `${ICON_BASE}${icon}.jpg`

export const spellIconUrl = (spell: string) => iconUrl(SPELL_ICONS[spell] ?? FALLBACK_ICON)

export const classIconUrl = (id: ClassId) => iconUrl(`classicon_${id}`)

export const spellsIn = (text: string): string[] => {
  const found: { at: number; name: string }[] = []
  let rest = text
  for (const name of NAMES_LONGEST_FIRST) {
    const at = rest.indexOf(name)
    if (at < 0) continue
    found.push({ at, name })
    rest = rest.slice(0, at) + '\u0000'.repeat(name.length) + rest.slice(at + name.length)
  }
  return found.sort((a, b) => a.at - b.at).map((f) => f.name)
}
