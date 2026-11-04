import { CLASS_IDS, CLASSES } from './data/classes'
import { GLOBAL_RULES } from './data/globalRules'
import { usePersistentState } from './hooks/usePersistentState'
import { firstSpecId } from './lib/specs'
import type { ClassId, Role, RotationMode, SpecKey, View } from './types'
import { ClassPicker } from './components/ClassPicker'
import { SpecTabs } from './components/SpecTabs'
import { SpecView } from './components/SpecView'
import { TierList } from './components/TierList'
import { Panel } from './components/ui/Panel'
import { SegmentedControl } from './components/ui/SegmentedControl'
import { TipBox } from './components/ui/TipBox'

const VIEWS = [
  { value: 'rotations', label: 'Rotations' },
  { value: 'tiers', label: 'Tier list' },
] as const satisfies { value: View; label: string }[]

const isClassId = (v: string): v is ClassId => (CLASS_IDS as string[]).includes(v)
const isView = (v: string): v is View => v === 'rotations' || v === 'tiers'
const isMode = (v: string): v is RotationMode => v === 'single' || v === 'aoe'
const isRole = (v: string): v is Role => v === 'dps' || v === 'heal' || v === 'tank'
const isAnyString = (v: string): v is string => v.length > 0

export const App = () => {
  const [view, setView] = usePersistentState<View>('rot.view', 'rotations', isView)
  const [clsId, setClsId] = usePersistentState<ClassId>('rot.cls', 'shaman', isClassId)
  const [storedSpec, setSpecId] = usePersistentState<string>('rot.spec', 'enhancement', isAnyString)
  const [mode, setMode] = usePersistentState<RotationMode>('rot.mode', 'single', isMode)
  const [role, setRole] = usePersistentState<Role>('rot.role', 'dps', isRole)

  const cls = CLASSES[clsId]
  const specId = cls.specs[storedSpec] ? storedSpec : firstSpecId(clsId)

  const pickClass = (id: ClassId) => {
    setClsId(id)
    setSpecId(firstSpecId(id))
  }

  const openSpec = (key: SpecKey) => {
    const [id, spec = ''] = key.split('/') as [ClassId, string]
    setClsId(id)
    setSpecId(spec)
    setMode('single')
    setView('rotations')
    window.scrollTo(0, 0)
  }

  return (
    <div className="mx-auto max-w-[1080px] px-4 pt-6 pb-16" style={{ '--class-color': cls.color }}>
      <header className="mb-4 text-center">
        <h1 className="m-0 font-display text-[30px] tracking-[0.04em] text-gold [text-shadow:0_2px_0_#000,0_0_18px_rgb(255_209_0/0.25)]">
          Forever Rotations
        </h1>
        <div className="mt-1 text-[13px] text-muted">
          Level 60 single-target and AoE priorities, openers, expected DPS and tier lists
        </div>
      </header>

      <SegmentedControl options={VIEWS} value={view} onChange={setView} className="mx-auto" />

      {view === 'tiers' ? (
        <div className="mt-6">
          <TierList role={role} onRoleChange={setRole} onOpenSpec={openSpec} />
        </div>
      ) : (
        <>
          <ClassPicker value={clsId} onChange={pickClass} />
          <SpecTabs cls={cls} value={specId} onChange={setSpecId} />
          <SpecView cls={cls} specId={specId} mode={mode} onModeChange={setMode} />
          <Panel title="Every class" className="mt-6">
            <TipBox tone="rules" items={GLOBAL_RULES} />
          </Panel>
        </>
      )}

      <p className="mt-6 text-center text-xs text-faint">
        Priority = check from the top, press the first one whose condition is true. AoE uses
        Forever's own values where the game data has them, Classic values otherwise. Icons from{' '}
        <a
          href="https://www.wowhead.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold-soft hover:underline"
        >
          Wowhead
        </a>
        .
      </p>
    </div>
  )
}
