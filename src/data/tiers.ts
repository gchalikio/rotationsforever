import type { TierBoards, TierSource } from '../types'

export const TIERS: TierBoards = {
  dps: {
    title: 'DPS',
    note: 'Single-target raid DPS at 60. Built mostly from two level-60 sims (MythicSim, SixtySim — both updated for the 2 Nov class changes) plus the better opinion lists. No real raid logs exist yet; expect changes in the first weeks after launch.',
    rows: [
      {
        tier: 'S',
        entries: [
          {
            spec: 'hunter/survival',
            note: '#1 in both level-60 sims (~1,290–1,310 DPS). Top number relies on melee weaving, unproven in raids',
          },
          {
            spec: 'warrior/fury',
            note: 'High in every source — the most consistent pick',
          },
        ],
      },
      {
        tier: 'A',
        entries: [
          {
            spec: 'shaman/enhancement',
            note: 'Top 3 in both sims; opinion lists have it B — contested',
          },
          {
            spec: 'paladin/retribution',
            note: 'MythicSim #2, SixtySim #5',
          },
          {
            spec: 'hunter/marksmanship',
            note: 'A almost everywhere; brings Trueshot Aura',
          },
          {
            spec: 'warlock/demonology',
            note: 'Top caster in both sims',
          },
        ],
      },
      {
        tier: 'B',
        entries: [
          {
            spec: 'druid/feral',
            note: 'A in both sims, B on opinion lists',
          },
          {
            spec: 'mage/arcane',
            note: 'A in MythicSim, B elsewhere',
          },
          {
            spec: 'mage/fire',
            note: 'A in MythicSim, B elsewhere',
          },
          {
            spec: 'hunter/beast-mastery',
            note: 'Middle of the sims',
          },
          {
            spec: 'warrior/arms',
            note: 'Middle of the pack',
          },
          {
            spec: 'warlock/affliction',
            note: 'Middle of the pack',
          },
          {
            spec: 'warlock/destruction',
            note: 'Middle of the pack',
          },
          {
            spec: 'rogue/combat',
            note: 'B in sims; some lists top 3 — contested',
          },
          {
            spec: 'rogue/assassination',
            note: 'B in sims, C on some lists',
          },
          {
            spec: 'rogue/subtlety',
            note: 'B in sims, C on some lists',
          },
        ],
      },
      {
        tier: 'C',
        entries: [
          {
            spec: 'priest/shadow',
            note: 'B in MythicSim, C elsewhere',
          },
          {
            spec: 'mage/frost',
            note: 'Lowest core spec in MythicSim (57% of the top) — picked for control',
          },
        ],
      },
      {
        tier: 'D',
        entries: [
          {
            spec: 'druid/balance',
            note: 'Bottom in every source: weak Eclipse, high mana cost',
          },
        ],
      },
      {
        tier: '?',
        entries: [
          {
            spec: 'shaman/elemental',
            note: 'Rated anywhere from A to D; MythicSim shows +35% after the 2 Nov notes',
          },
        ],
      },
    ],
  },
  heal: {
    title: 'Healers',
    note: 'Low confidence: no source simulates group healing well. Raw single-target HPS from SixtySim is within ~10% across all five, so every healer is viable.',
    rows: [
      {
        tier: 'A',
        entries: [
          {
            spec: 'druid/restoration',
            note: 'SixtySim HPS 1,387 — S on Gamer-Guides',
          },
          {
            spec: 'shaman/restoration',
            note: 'SixtySim HPS 1,384 — S on Rankedboost',
          },
          {
            spec: 'priest/holy',
            note: "HPS 1,307 — 'most complete group healer' (Conquestcapped)",
          },
          {
            spec: 'paladin/holy',
            note: 'HPS 1,303 — expected to scale into the best single-target healer',
          },
          {
            spec: 'priest/discipline',
            note: 'HPS 1,261 — S on several lists (Penance + shields), Penance was nerfed',
          },
        ],
      },
    ],
  },
  tank: {
    title: 'Tanks',
    note: 'Depends on content: raids reward the warrior, dungeons the paladin.',
    rows: [
      {
        tier: 'S',
        entries: [
          {
            spec: 'warrior/protection',
            note: '#1 SixtySim threat (2,293 TPS) and lowest damage taken — the safest raid main tank',
          },
        ],
      },
      {
        tier: 'A',
        entries: [
          {
            spec: 'druid/feral',
            note: "Bear: S in MythicSim (2,543 TPS) but its threat values aren't verified in game yet",
          },
          {
            spec: 'paladin/protection',
            note: 'Best in dungeons (Consecration, 10 yd taunt), last in both sims for raid threat',
          },
        ],
      },
    ],
  },
}

export const TIER_SOURCES: TierSource[] = [
  {
    name: 'MythicSim tier list',
    url: 'https://mythicsim.com/wow-forever/tier-list',
    note: '4 Nov 2026 · level-60 sim',
  },
  {
    name: 'SixtySim',
    url: 'https://sixtysim.com/',
    note: '3 Nov 2026 · level-60 sim',
  },
  {
    name: 'Conquestcapped',
    url: 'https://conquestcapped.com/guides/wow-forever/wow-forever-tier-list/',
    note: '2 Nov 2026 · opinion',
  },
  {
    name: 'Noob to Boss',
    url: 'https://noobtoboss.com/wowforever-dps-tierlist/',
    note: '19 Oct 2026 · level-30 beta',
  },
  {
    name: 'Gamer Guides',
    url: 'https://gamer-guides.com/warcraft-forever/tier-list-beta/',
    note: '18 Oct 2026 · beta',
  },
  {
    name: 'RankedBoost',
    url: 'https://rankedboost.com/world-of-warcraft/forever/tier-list/',
    note: '3 Oct 2026 · grades only',
  },
]
