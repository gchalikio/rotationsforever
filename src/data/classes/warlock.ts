import type { ClassData } from '../../types'

export const warlock: ClassData = {
  id: 'warlock',
  name: 'Warlock',
  color: '#8788EE',
  specs: {
    affliction: {
      name: 'Affliction',
      icon: 'spell_shadow_deathcoil',
      prePull: ['Demon Armor', 'Summon Imp, then Demonic Sacrifice (+15% Shadow)'],
      single: {
        opener: [
          'Curse of the Elements',
          'Corruption',
          'Bane of Agony',
          'Siphon Life',
          'Shadow Bolt',
        ],
        priority: [
          {
            spell: 'Shadow Bolt',
            when: 'Shadow Trance up (instant)',
          },
          {
            spell: 'Corruption',
            when: 'not on the target, ≥ 6 s left',
          },
          {
            spell: 'Bane of Agony',
            when: 'not on the target, ≥ 18 s left',
          },
          {
            spell: 'Siphon Life',
            when: 'not on the target',
          },
          {
            spell: 'Curse of the Elements',
            when: 'missing',
          },
          {
            spell: 'Life Tap',
            when: "can't afford the next spell",
          },
          {
            spell: 'Wrack',
            when: 'filler — or Shadow Bolt if it does more per second',
          },
        ],
        mechanics: [
          'Bane of Agony: 552 over 24 s in 12 ticks — ticks 1–4 half, 9–12 ×1.5. Recasting restarts at tick 1',
          'Wrack: 86 per second over a 6 s channel; your other Shadow DoTs deal +10% while it runs',
          'Soul Siphon: Wrack and drains +12% per other Affliction effect, max +36%',
          'Pandemic: DoT crits deal ×2',
          'Shadow Mastery +10% Shadow; Improved Corruption +10%',
          'Curse of the Elements (+10%) stacks with Bane of Agony — curses and banes are separate',
          'Life Tap: 424 HP → 509 mana with Improved Life Tap',
        ],
        tricks: [
          'Sacrifice the Imp, not the Felhunter — only the Imp gives damage',
          'Let Bane of Agony run its full 24 s: the last ticks are the biggest',
        ],
        avoid: ['Refreshing Bane of Agony early', 'Life Tap at full mana'],
      },
      aoe: {
        when: '3+ enemies: spread DoTs. Burst AoE is weak.',
        opener: [
          'Corruption',
          'Bane of Agony',
          'Corruption',
          'Bane of Agony',
          'Howl of Terror',
          'Rain of Fire',
        ],
        priority: [
          {
            spell: 'Corruption',
            when: 'on every target that lacks it',
          },
          {
            spell: 'Bane of Agony',
            when: 'each mob that lives 24+ s',
          },
          {
            spell: 'Howl of Terror',
            when: 'pack on you',
          },
          {
            spell: 'Rain of Fire',
            when: 'stacked mobs',
          },
          {
            spell: 'Drain Soul',
            when: 'as needed (Life Tap for mana)',
          },
        ],
        mechanics: [
          'Bane of Agony: 552 over 24 s, ramps up — only worth it on mobs that live',
          'Pandemic: DoT crits deal up to ×2',
          'Grim Reach: +10/20% range on Affliction spells',
        ],
        tricks: ['Shadow Trance procs on single-target while the DoTs tick'],
        avoid: ["Wrack in AoE — it's single-target"],
      },
      dps: {
        estimate: 318,
        low: 238,
        high: 366,
        confidence: 'low',
        sources: [
          {
            name: 'Shadow Bolt',
            dps: 171,
          },
          {
            name: 'Corruption',
            dps: 74,
          },
          {
            name: 'Bane of Agony',
            dps: 40,
          },
        ],
      },
    },
    destruction: {
      name: 'Destruction',
      icon: 'spell_shadow_rainoffire',
      prePull: ['Demon Armor', 'Imp out'],
      single: {
        opener: ['Immolate', 'Conflagrate', 'Shadowburn', 'Curse of the Elements', 'Shadow Bolt'],
        priority: [
          {
            spell: 'Conflagrate',
            when: 'on cooldown',
          },
          {
            spell: 'Shadowburn',
            when: 'on cooldown',
          },
          {
            spell: 'Immolate',
            when: 'not on the target',
          },
          {
            spell: 'Curse of the Elements',
            when: 'missing',
          },
          {
            spell: 'Soul Fire',
            when: 'on cooldown while the Fire buff is up',
          },
          {
            spell: 'Shadow Bolt',
            when: 'filler',
          },
          {
            spell: 'Life Tap',
            when: 'low mana',
          },
        ],
        mechanics: [
          "Shadow and Flame 5/5: Conflagrate doesn't consume Immolate and gives +20% Shadow for 20 s; Shadowburn refunds its shard and gives +20% Fire for 20 s",
          'Ruin: Destruction crits deal ×2',
          'Agonizing Flames: +10% Destruction damage',
          'Incinerate: 201–233, +25% with Immolate up',
          'Searing Pain: 107–125 — weak',
        ],
        tricks: [
          'Keep BOTH Shadow and Flame buffs up all the time',
          'Use Shadowburn on cooldown — the shard comes back',
        ],
        avoid: ['Holding Shadowburn for execute range'],
      },
      aoe: {
        when: '3+ enemies; best at 4+.',
        opener: ['Bane of Havoc', 'Rain of Fire', 'Rain of Fire', 'Howl of Terror'],
        priority: [
          {
            spell: 'Bane of Havoc',
            when: "on a high-health mob that isn't your main target",
          },
          {
            spell: 'Howl of Terror',
            when: 'pack on you',
          },
          {
            spell: 'Rain of Fire',
            when: 'stacked — the filler',
          },
          {
            spell: 'Hellfire',
            when: 'pack on you and health allows',
          },
          {
            spell: 'Immolate',
            when: 'priority target, then Conflagrate',
          },
        ],
        mechanics: [
          'Rain of Fire: 8 yd circle, 30 yd range',
          'Hellfire: 210 Fire per second to nearby enemies AND 210 per second to you',
          'Pyroclasm: Rain of Fire and Hellfire can stun for 3 s',
          'Bane of Havoc: 15% of all your damage to other targets is copied to the cursed one, 5 min',
          'Howl of Terror: up to 5 enemies within 10 yd flee',
        ],
        tricks: ['Bane of Havoc + Rain of Fire roughly doubles damage on the cursed target'],
        avoid: [
          'Hellfire when low',
          'Rain of Fire right after Howl of Terror — it breaks the fear',
        ],
      },
      dps: {
        estimate: 380,
        low: 285,
        high: 437,
        confidence: 'low',
        sources: [
          {
            name: 'Shadow Bolt',
            dps: 129,
          },
          {
            name: 'Immolate',
            dps: 76,
          },
          {
            name: 'Conflagrate',
            dps: 75,
          },
        ],
      },
    },
    demonology: {
      name: 'Demonology',
      icon: 'spell_shadow_metamorphosis',
      prePull: ['Demon Armor', 'Succubus out — do NOT sacrifice her'],
      single: {
        opener: ['Corruption', 'Bane of Agony', 'Immolate', 'Searing Pain', 'Shadow Bolt'],
        priority: [
          {
            spell: 'Soul Fire',
            when: 'Decimation up (free, 40% faster)',
          },
          {
            spell: 'Corruption',
            when: 'not on the target (also Bane of Agony, Immolate)',
          },
          {
            spell: 'Searing Pain',
            when: 'Demonic Brand not on the target',
          },
          {
            spell: 'Conflagrate',
            when: 'Immolate has ≤ 5 s left',
          },
          {
            spell: 'Shadow Bolt',
            when: 'filler',
          },
          {
            spell: 'Life Tap',
            when: 'low mana',
          },
        ],
        mechanics: [
          'With the Succubus out: Master Demonologist +10% Shadow, Soul Link +3%, Demonic Knowledge +60 spell power, and her hits of 102–135 every 2 s',
          'Decimation: Shadow Bolt or Searing Pain landing below 35% gives 10 s of free, 40% faster Soul Fire',
          "Demonic Brand: your pet's next attacks deal +65–68",
        ],
        tricks: ["Cast Soul Fire the moment Decimation shows — don't wait for 20%"],
        avoid: ['Sacrificing the Succubus', 'Re-summoning mid-fight (10 s cast)'],
      },
      aoe: {
        when: '3+ enemies. AoE comes from shared Destruction spells.',
        opener: ['Corruption', 'Bane of Agony', 'Rain of Fire', 'Howl of Terror'],
        priority: [
          {
            spell: 'Howl of Terror',
            when: 'pack on you',
          },
          {
            spell: 'Rain of Fire',
            when: 'stacked mobs',
          },
          {
            spell: 'Hellfire',
            when: 'Voidwalker tanking and health allows',
          },
          {
            spell: 'Corruption',
            when: 'on the longest-living mobs (also Bane of Agony)',
          },
        ],
        mechanics: [
          'Master Demonologist with the Imp: +2–10% Fire damage — Rain of Fire and Hellfire are Fire',
          'Demonic Sacrifice of the Succubus: +15% Fire',
          'Demonic Pact: summon a demon without losing the Sacrifice buff',
          'No pet AoE in Forever (no Felguard)',
        ],
        tricks: ['Sacrifice the Succubus for Fire damage before AoE pulls'],
        avoid: ['Expecting the pet to hold several mobs'],
      },
      dps: {
        estimate: 401,
        low: 301,
        high: 461,
        confidence: 'low',
        sources: [
          {
            name: 'Corruption',
            dps: 60,
          },
          {
            name: 'Soul Fire',
            dps: 56,
          },
          {
            name: 'Shadow Bolt',
            dps: 55,
          },
        ],
      },
    },
  },
}
