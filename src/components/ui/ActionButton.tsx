import { spellIconUrl } from '../../lib/spells'

interface ActionButtonProps {
  spell: string
  size?: 'sm' | 'md'
  keybind?: string
  className?: string
}

export const ActionButton = ({
  spell,
  size = 'md',
  keybind,
  className = '',
}: ActionButtonProps) => (
  <span
    title={spell}
    style={{ backgroundImage: `url('${spellIconUrl(spell)}')` }}
    className={`relative inline-block flex-none rounded border border-black bg-black bg-cover bg-center shadow-[0_0_0_1px_var(--color-edge-strong),inset_0_0_0_1px_rgb(255_255_255/0.15),0_2px_5px_rgb(0_0_0/0.8)] ${
      size === 'sm' ? 'size-[34px]' : 'size-11'
    } ${className}`}
  >
    {keybind && (
      <span className="absolute top-px right-[3px] text-[11px] font-bold text-white [text-shadow:0_0_2px_#000,0_0_2px_#000,0_0_2px_#000]">
        {keybind}
      </span>
    )}
  </span>
)
