import { spellsIn } from '../../lib/spells'
import { ActionButton } from './ActionButton'

interface SpellIconsProps {
  text: string
  fallbackText?: string
  size?: 'sm' | 'md'
  keybind?: string
  max?: number
}

export const SpellIcons = ({
  text,
  fallbackText = '',
  size = 'md',
  keybind,
  max = 2,
}: SpellIconsProps) => {
  const found = spellsIn(text)
  const spells = (found.length ? found : spellsIn(fallbackText)).slice(0, max)
  const shown = spells.length ? spells : [text]
  return (
    <span className="flex">
      {shown.map((spell, i) => (
        <ActionButton
          key={spell}
          spell={spell}
          size={size}
          keybind={i === 0 ? keybind : undefined}
          className={i > 0 ? '-ml-2' : ''}
        />
      ))}
    </span>
  )
}
