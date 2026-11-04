import { Fragment } from 'react'
import { Panel } from './ui/Panel'
import { SpellIcons } from './ui/SpellIcons'

interface OpenerProps {
  steps: string[]
}

export const Opener = ({ steps }: OpenerProps) => (
  <Panel title="Opener">
    <div className="flex flex-wrap items-center gap-x-1 gap-y-1.5">
      {steps.map((step, i) => (
        <Fragment key={`${step}-${i}`}>
          {i > 0 && (
            <span aria-hidden className="-mt-[22px] text-lg text-gold-soft">
              ›
            </span>
          )}
          <div className="grid w-[82px] justify-items-center gap-[5px] text-center">
            <SpellIcons text={step} keybind={String(i + 1)} />
            <div className="text-[11.5px] leading-tight">{step}</div>
          </div>
        </Fragment>
      ))}
    </div>
  </Panel>
)
