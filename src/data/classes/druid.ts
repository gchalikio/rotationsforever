import type { ClassData } from '../../types'

export const druid: ClassData = {
  id: 'druid',
  name: 'Druid',
  color: '#FF7C0A',
  specs: {
    feral: {
      name: 'Feral',
      icon: 'ability_druid_catform',
      prePull: [
        'Mark of the Wild, Thorns',
        'Cat Form → Prowl',
        'Come in from behind at full Energy (Poised: −10 on your opener)',
      ],
      single: {
        opener: ['Ravage', 'Rake', 'Faerie Fire', 'Shred', 'Shred', 'Rip'],
        priority: [
          {
            spell: 'Shifting Power',
            when: 'talented, Energy ≤ 60 and you have mana',
          },
          {
            spell: 'Shred',
            when: 'Clearcasting up',
          },
          {
            spell: 'Faerie Fire',
            when: 'not on the target (free in Cat Form)',
          },
          {
            spell: 'Rip',
            when: '5 combo points and Rip not up',
          },
          {
            spell: 'Rake',
            when: 'not up',
          },
          {
            spell: 'Shred',
            when: 'from behind',
          },
          {
            spell: 'Ferocious Bite',
            when: '5 combo points with Rip already up',
          },
        ],
        mechanics: [
          "Ravage: 60 Energy, 435% + 426, can't be dodged",
          'Shred: 60 Energy for 200% + 160 (−18 Energy with Shredding Attacks). Claw: 45 Energy for 140% + 161',
          'Rip at 5 points: 180 every 2 s × 6 ≈ 1,080, ignores armour',
          'Rend and Tear: +3–15% damage while a bleed is up',
          'Faerie Fire: −505 armour',
          'Energy: 20 every 2 s',
        ],
        tricks: [
          'With Predatory Discipline, pool Energy before Ferocious Bite — the bonus damage is free',
          'Without Shredding Attacks, Claw is about as good per Energy as Shred',
        ],
        avoid: [
          'Powershifting — shifting sets your Energy to 0',
          'Ferocious Bite with lots of spare Energy (without Predatory Discipline)',
          'Bear Form for damage',
        ],
      },
      aoe: {
        when: '3+ enemies — Bear Form only. Cat Form has no AoE.',
        opener: ['Bear Form', 'Demoralizing Roar', 'Swipe', 'Swipe'],
        priority: [
          {
            spell: 'Demoralizing Roar',
            when: 'not up on the pack',
          },
          {
            spell: 'Swipe',
            when: '2+ mobs in front — spend Rage here first',
          },
          {
            spell: 'Maul',
            when: 'excess Rage',
          },
          {
            spell: 'Lacerate',
            when: 'priority target',
          },
        ],
        mechanics: [
          'Swipe hits 3 targets',
          'Feral Instinct: +10/20/30% Swipe; Savage Fury: +5/10% Swipe and Maul',
          'Demoralizing Roar: −204 attack power to enemies within 10 yd, 30 s',
        ],
        tricks: ['Re-press Demoralizing Roar as more mobs join'],
        avoid: ['Cat Form on packs'],
      },
      dps: {
        estimate: 246,
        low: 132,
        high: 252,
        confidence: 'low',
        sources: [
          {
            name: 'Melee swings',
            dps: 77,
          },
          {
            name: 'Shred',
            dps: 65,
          },
          {
            name: 'Rip',
            dps: 64,
          },
        ],
      },
    },
    balance: {
      name: 'Balance',
      icon: 'spell_nature_starfall',
      prePull: ['Mark of the Wild', 'Moonkin Form'],
      single: {
        opener: ['Insect Swarm', 'Moonfire', 'Wrath', 'Starfire', 'Wrath'],
        priority: [
          {
            spell: 'Moonkin Form',
            when: 'not in it',
          },
          {
            spell: 'Moonfire',
            when: 'not on the target',
          },
          {
            spell: 'Insect Swarm',
            when: 'not on the target',
          },
          {
            spell: 'Starfire',
            when: 'only while Eclipse is up',
          },
          {
            spell: 'Wrath',
            when: 'filler',
          },
        ],
        mechanics: [
          "Each Wrath that lands gives Eclipse charges that shorten Starfire's cast",
          'Coefficients: Starfire 1.0, Wrath 0.571, Moonfire 0.15 + 0.13 per tick, Insect Swarm 0.158 per tick',
          'Improved Wrath: 1.5 s cast',
          "Nature's Grace: a crit speeds up your next cast and global cooldown",
          "Moonkin Form doubles Omen of Clarity's chance",
        ],
        tricks: ['Put both DoTs up before your first Wrath so they tick the whole fight'],
        avoid: ["Faerie Fire for damage (armour doesn't affect spells)", 'Hurricane on one target'],
      },
      aoe: {
        when: '3+ enemies: Hurricane + Moonfire spread.',
        opener: ['Moonkin Form', 'Hurricane', 'Moonfire', 'Moonfire'],
        priority: [
          {
            spell: 'Hurricane',
            when: '3+ stacked',
          },
          {
            spell: 'Moonfire',
            when: 'tab to each mob that lacks it',
          },
          {
            spell: 'Insect Swarm',
            when: 'longest-living mob',
          },
          {
            spell: 'Starfire',
            when: 'single-target filler (or Wrath)',
          },
        ],
        mechanics: [
          'Hurricane: 132 Nature per second for 10 s (1,320), 8 yd circle, 30 yd range; enemies inside attack 20% slower',
          "Nature's Reach: +10/20% range, including Hurricane",
          'Moonfire: 128–150 + 240 over 12 s',
        ],
        tricks: ["Entangling Roots (or a mage's Frost Nova) to hold mobs inside Hurricane"],
        avoid: ['Moving or getting interrupted mid-Hurricane'],
      },
      dps: {
        estimate: 162,
        low: 129,
        high: 194,
        confidence: 'low',
        sources: [
          {
            name: 'Wrath',
            dps: 81,
          },
          {
            name: 'Moonfire',
            dps: 47,
          },
          {
            name: 'Insect Swarm',
            dps: 34,
          },
        ],
      },
    },
    restoration: {
      name: 'Restoration',
      icon: 'spell_nature_healingtouch',
      prePull: ['Mark of the Wild'],
      single: {
        opener: ['Moonfire', 'Wrath'],
        priority: [
          {
            spell: 'Moonfire',
            when: 'not on the target',
          },
          {
            spell: 'Wrath',
            when: 'filler',
          },
          {
            spell: 'Innervate',
            when: 'low mana',
          },
        ],
        mechanics: ['Wrath: 92–102, 2 s cast', 'Moonfire: 128–150 + 240 over 12 s'],
        tricks: ['If mana allows, spamming Moonfire for its direct hit can beat Wrath'],
        avoid: ["Nature's Swiftness on Wrath"],
      },
      aoe: {
        when: "Weak damage AoE (Hurricane, Moonfire spread). Resto's AoE strength is healing.",
        opener: ['Wild Growth', 'Hurricane', 'Rejuvenation'],
        priority: [
          {
            spell: 'Wild Growth',
            when: '2+ party members hurt',
          },
          {
            spell: 'Tranquility',
            when: 'whole party low',
          },
          {
            spell: 'Rejuvenation',
            when: 'spot heals (or Swiftmend)',
          },
          {
            spell: 'Hurricane',
            when: 'solo or spare mana',
          },
          {
            spell: 'Moonfire',
            when: 'spread for damage',
          },
        ],
        mechanics: [
          "Wild Growth: heals the target's party for 679 over 7 s within 43.5 yd — castable while moving",
          'Improved Tranquility: −100% threat, −60% cooldown',
          'Hurricane: 1,320 Nature over 10 s',
        ],
        tricks: [
          'Improved Tranquility makes Tranquility a threat-free group heal you can use often',
        ],
        avoid: ['Pulling packs to solo as Restoration'],
      },
      dps: {
        estimate: 88,
        low: 80,
        high: 102,
        confidence: 'medium',
        sources: [
          {
            name: 'Wrath',
            dps: 55,
          },
          {
            name: 'Moonfire',
            dps: 34,
          },
        ],
      },
    },
  },
}
