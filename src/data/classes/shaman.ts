import type { ClassData } from '../../types'

export const shaman: ClassData = {
  id: 'shaman',
  name: 'Shaman',
  color: '#0070DD',
  specs: {
    enhancement: {
      name: 'Enhancement',
      icon: 'spell_nature_lightningshield',
      prePull: [
        'Windfury Weapon on your weapon',
        'Lightning Shield',
        'Call of the Elements near the pull spot — Strength of Earth and Grace of Air are up from the first swing (they work within 30 yd)',
        'Get behind the target',
      ],
      single: {
        opener: ['Stormstrike', 'Earth Shock', 'Magma Totem', 'Rage of the Farseer', 'Fire Nova'],
        priority: [
          {
            spell: 'Stormstrike',
            when: 'on cooldown (6 s)',
          },
          {
            spell: 'Earth Shock',
            when: 'shock ready — always right after Stormstrike',
          },
          {
            spell: 'Lightning Bolt',
            when: 'only when instant at max Maelstrom stacks',
          },
          {
            spell: 'Rage of the Farseer',
            when: 'ready',
          },
          {
            spell: 'Magma Totem',
            when: 'expired (20 s) — Call of the Elements if your totems dropped',
          },
          {
            spell: 'Fire Nova',
            when: 'fire totem up, target within 10 yd of it',
          },
        ],
        mechanics: [
          'All shocks share one 6 s cooldown. Earth Shock (517–545) beats Flame Shock (245 + 256 over 12 s) and Frost Shock',
          'Stormstrike: 150% normalized weapon damage, 6 s cooldown; your next Earth Shock or Lightning Bolt deals +20% → Earth Shock ≈ 669 with Concussion 5/5',
          'Windfury Weapon: 2 extra attacks with +333 attack power ×1.4, 1.5 s internal cooldown. Stormstrike can proc it',
          "Windfury Weapon switches off Windfury Totem — don't use both",
          'Strength of Earth (+84 AP) and Grace of Air (+77 Agility) only work within 30 yd of the totem',
          'Magma Totem: 73 Fire every 2 s within 8 yd of the totem (totems drop 2 yd from you)',
          'Fire Nova: 232–258, 10 s cooldown, 375 mana',
          'Flurry: +30% attack speed for 3 swings',
        ],
        tricks: [
          'The core loop: Stormstrike → Earth Shock back-to-back every 6 s',
          'In melee, Magma Totem beats Searing Totem',
          "From behind, your swings and Stormstrike can't be dodged or parried",
        ],
        avoid: [
          'Hard-casting Lightning Bolt — it resets your swing',
          'Flame Shock or Frost Shock instead of Earth Shock',
          'Windfury Totem on top of Windfury Weapon',
        ],
      },
      aoe: {
        when: '3+ enemies in melee: Magma Totem + Fire Nova.',
        opener: ['Magma Totem', 'Flame Shock', 'Stormstrike', 'Fire Nova', 'Chain Lightning'],
        priority: [
          {
            spell: 'Magma Totem',
            when: 'not up and mobs within 8 yd',
          },
          {
            spell: 'Fire Nova',
            when: 'on cooldown',
          },
          {
            spell: 'Rage of the Farseer',
            when: 'burst',
          },
          {
            spell: 'Stormstrike',
            when: 'main target',
          },
          {
            spell: 'Chain Lightning',
            when: 'right after Stormstrike (+20%)',
          },
          {
            spell: 'Flame Shock',
            when: 'on the shared shock cooldown',
          },
        ],
        mechanics: [
          'Magma Totem: 73 Fire every 2 s for 20 s within 8 yd',
          'Fire Nova: 232–258 to enemies within 10 yd of your fire totem, 10 s cooldown',
          'Chain Lightning: 119–133, −30% per jump, 3 targets, 6 s cooldown',
          'Call of Flame: +5–15% to fire totems and Fire Nova',
          'Maelstrom Weapon speeds up Lightning Bolt only',
        ],
        tricks: ['Totemic Call pulls Magma Totem back to you when the pack drifts'],
        avoid: [
          'Fire Nova with no fire totem near the mobs — it fails',
          'Searing Totem on AoE pulls',
        ],
      },
      dps: {
        estimate: 338,
        low: 311,
        high: 381,
        confidence: 'medium',
        sources: [
          {
            name: 'Earth Shock',
            dps: 87,
          },
          {
            name: 'Melee swings',
            dps: 82,
          },
          {
            name: 'Windfury Weapon',
            dps: 60,
          },
        ],
      },
    },
    elemental: {
      name: 'Elemental',
      icon: 'spell_nature_lightning',
      prePull: [
        'Lightning Shield',
        'Call of the Elements before the pull',
        'Stand within ~5–6 yd so Magma Totem reaches',
      ],
      single: {
        opener: ['Lightning Mastery', 'Flame Shock', 'Magma Totem', 'Lightning Bolt'],
        priority: [
          {
            spell: 'Lightning Mastery',
            when: 'on cooldown (no global cooldown)',
          },
          {
            spell: 'Flame Shock',
            when: 'not on the target',
          },
          {
            spell: 'Earth Shock',
            when: 'shock ready and Flame Shock has > 6 s left',
          },
          {
            spell: 'Magma Totem',
            when: 'fire totem missing (Searing Totem if out of 8 yd)',
          },
          {
            spell: 'Lightning Bolt',
            when: 'filler',
          },
        ],
        mechanics: [
          'Call of Flame 3/3: Flame Shock lasts 21 s (7 × 64) and Flame Shock, fire totems and Fire Nova deal +15%',
          'Lightning Bolt cast: 3.0 → 2.5 s with Elemental Alacrity → 2.0 s under Lightning Mastery (15 s, 3 min cooldown)',
          'Lightning Overload: 30% for a second bolt at half damage',
          'Chain Lightning is only 119–133 on one target',
          'Elemental Focus: a free next damage spell',
        ],
        tricks: [
          'Lightning Mastery right at the start, it has no global cooldown',
          'Keep Earth Shock on your bar — it fits between Flame Shocks',
        ],
        avoid: [
          'Chain Lightning on a single target',
          'Frost Shock for damage',
          'Refreshing Flame Shock early',
        ],
      },
      aoe: {
        when: '2–3+ enemies: Chain Lightning. Packed on the tank: add Magma Totem + Fire Nova.',
        opener: [
          'Magma Totem',
          'Lightning Mastery',
          'Chain Lightning',
          'Chain Lightning',
          'Fire Nova',
        ],
        priority: [
          {
            spell: 'Lightning Mastery',
            when: 'on pull — no Chain Lightning cooldown for 15 s',
          },
          {
            spell: 'Chain Lightning',
            when: 'on cooldown',
          },
          {
            spell: 'Fire Nova',
            when: 'mobs within 10 yd of your fire totem',
          },
          {
            spell: 'Flame Shock',
            when: 'on a 2nd / 3rd mob',
          },
          {
            spell: 'Earth Shock',
            when: 'interrupt or burst',
          },
          {
            spell: 'Lightning Bolt',
            when: 'filler',
          },
        ],
        mechanics: [
          'Lightning Mastery: 15 s with no Chain Lightning cooldown',
          'Lightning Overload: 30% for a free half-damage Chain Lightning',
          'Call of Thunder: +5% Chain Lightning crit; Elemental Fury: +100% crit bonus',
          'Elemental Reach: +6 yd to Chain Lightning and Fire Nova',
          'Eye of the Storm: up to 70% to ignore pushback',
        ],
        tricks: ['Magma Totem next to the tank before Lightning Mastery'],
        avoid: ['Chain Lightning spam without Lightning Mastery on long pulls — mana'],
      },
      dps: {
        estimate: 250,
        low: 240,
        high: 336,
        confidence: 'low',
        sources: [
          {
            name: 'Lightning Bolt',
            dps: 143,
          },
          {
            name: 'Earth Shock',
            dps: 41,
          },
          {
            name: 'Flame Shock',
            dps: 40,
          },
        ],
      },
    },
    restoration: {
      name: 'Restoration',
      icon: 'spell_nature_magicimmunity',
      prePull: ['Water Shield', 'Stand within ~5–6 yd for totems'],
      single: {
        opener: [
          "Nature's Swiftness",
          'Lightning Bolt',
          'Earth Shock',
          'Searing Totem',
          'Lightning Bolt',
        ],
        priority: [
          {
            spell: 'Earth Shock',
            when: 'on the shared shock cooldown',
          },
          {
            spell: 'Magma Totem',
            when: 'fire totem missing (Searing Totem if out of 8 yd)',
          },
          {
            spell: 'Mana Tide Totem',
            when: 'mana below 50%',
          },
          {
            spell: 'Lightning Bolt',
            when: 'filler',
          },
        ],
        mechanics: [
          "Nature's Swiftness makes Lightning Bolt instant; its cooldown starts when you use it",
          'Water Shield returns 2% of max mana on spell crits',
          'Mana Tide Totem: 12 s, 5 min cooldown',
        ],
        tricks: ["Open with Nature's Swiftness + Lightning Bolt for a free instant bolt"],
        avoid: ['Chain Lightning on one target'],
      },
      aoe: {
        when: 'Weak damage AoE. For damage: Magma Totem, Fire Nova, Chain Lightning. For group damage: Chain Heal.',
        opener: ['Magma Totem', 'Flame Shock', 'Fire Nova', 'Chain Lightning'],
        priority: [
          {
            spell: 'Riptide',
            when: 'healing: most-hurt player (+25% Chain Heal on them)',
          },
          {
            spell: 'Chain Heal',
            when: 'start on the Riptide target',
          },
          {
            spell: 'Magma Totem',
            when: 'damage: mobs within 8 yd',
          },
          {
            spell: 'Fire Nova',
            when: 'on cooldown',
          },
          {
            spell: 'Mana Tide Totem',
            when: 'low mana',
          },
        ],
        mechanics: [
          'Riptide: 805 over 15 s, 12 s cooldown, +25% Chain Heal on that target',
          'Chain Heal: 3 targets, each jump 50% of the one before',
          'Water Shield: 2% max mana per globe',
        ],
        tricks: ['Solo: Magma Totem + Fire Nova is the best damage you have'],
        avoid: ['Chain Heal when only one person is hurt'],
      },
      dps: {
        estimate: 195,
        low: 156,
        high: 229,
        confidence: 'low',
        sources: [
          {
            name: 'Lightning Bolt',
            dps: 91,
          },
          {
            name: 'Earth Shock',
            dps: 73,
          },
          {
            name: 'Magma Totem',
            dps: 31,
          },
        ],
      },
    },
  },
}
