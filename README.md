# Forever Rotations

WoW Forever level 60 rotations, AoE, expected DPS and tier lists — https://gchalikio.github.io/rotationsforever/

React + TypeScript + Tailwind CSS, built with Vite. Every push to `main` deploys via GitHub Actions.

## Develop

```sh
yarn install
yarn dev          # http://localhost:5173/rotationsforever/
yarn lint && yarn typecheck && yarn format:check
```

## Where things live

| What                                    | File                          |
| --------------------------------------- | ----------------------------- |
| A class's specs, rotations, AoE and DPS | `src/data/classes/<class>.ts` |
| Tier lists and their sources            | `src/data/tiers.ts`           |
| "Every class" rules                     | `src/data/globalRules.ts`     |
| Spell name → Wowhead icon               | `src/data/spellIcons.ts`      |
| Data types                              | `src/types.ts`                |
| Shared UI (Panel, TipBox, buttons…)     | `src/components/ui/`          |
| Page sections (spec view, tier list…)   | `src/components/`             |
| Colours, fonts, WoW-style utilities     | `src/index.css` (`@theme`)    |

Spell names in openers and priorities get their icon automatically when they match a key in
`spellIcons.ts`. New spell? Add `"Spell Name": "wowhead_icon_name"` there — the icon name is the
file name on Wowhead (e.g. `spell_frost_frostbolt02`).
