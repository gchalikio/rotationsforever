import type { ClassData } from '../../types'

export const rogue: ClassData = {
  id: 'rogue',
  name: 'Rogue',
  color: '#FFF468',
  specs: {
    combat: {
      name: 'Combat',
      icon: 'ability_backstab',
      prePull: [
        'Instant Poison on the main hand, Deadly Poison on the off hand',
        'Stealth',
        'Come in from behind with full Energy (Poised: −10 on your opener)',
      ],
      single: {
        opener: ['Garrote', 'Adrenaline Rush', 'Slice and Dice', 'Shank', 'Sinister Strike'],
        priority: [
          {
            spell: 'Adrenaline Rush',
            when: 'on cooldown',
          },
          {
            spell: 'Slice and Dice',
            when: 'under 2 s left',
          },
          {
            spell: 'Shank',
            when: 'Energy + 40 fits under max',
          },
          {
            spell: 'Expose Armor',
            when: '5 combo points, not on the target',
          },
          {
            spell: 'Eviscerate',
            when: '5 combo points',
          },
          {
            spell: 'Sinister Strike',
            when: 'filler',
          },
        ],
        mechanics: [
          'Shank: 5 Energy, gives 40 Energy with Flash of Steel 5/5, 8 s cooldown',
          'Adrenaline Rush doubles your Energy regen (40 per 2 s)',
          'Aggression +15% Sinister Strike & Eviscerate; Coup de Grace +20% Eviscerate; Flawless Execution −15 Energy on Eviscerate',
          'Hack and Slash: 1–5% chance for an extra swing with swords',
          'Expose Armor at 5 combo points: −2,250 armour',
        ],
        tricks: [
          'Expose Armor at 5 points is roughly +25–35% physical damage against plate',
          'Finish at 5 combo points — low-point Eviscerates waste Energy in long fights',
        ],
        avoid: ['Crippling Poison on a damage weapon', 'Eviscerate under 5 combo points'],
      },
      aoe: {
        when: '2+ enemies in melee: Blade Flurry (it adds one extra target).',
        opener: [
          'Cheap Shot',
          'Sinister Strike',
          'Slice and Dice',
          'Blade Flurry',
          'Adrenaline Rush',
          'Shank',
        ],
        priority: [
          {
            spell: 'Blade Flurry',
            when: 'ready, 2+ mobs in melee',
          },
          {
            spell: 'Adrenaline Rush',
            when: 'pulls of 3+',
          },
          {
            spell: 'Slice and Dice',
            when: 'keep it up',
          },
          {
            spell: 'Shank',
            when: 'on cooldown — cheap Energy refund',
          },
          {
            spell: 'Eviscerate',
            when: '5 points, on the lowest or most dangerous mob',
          },
          {
            spell: 'Sinister Strike',
            when: 'filler',
          },
        ],
        mechanics: [
          'Blade Flurry: your melee attacks hit an extra nearby enemy for 15 s, plus attack speed',
          "Shank: 5 Energy, returns 25 Energy (+15 with Flash of Steel), can't miss",
          'Adrenaline Rush: double Energy regen for 15 s',
          'Poised: your first ability from full Energy costs 10 less',
        ],
        tricks: ['Save Blade Flurry + Adrenaline Rush for pulls of 3+'],
        avoid: [
          'Blade Flurry next to a Sapped or Gouged mob — it breaks the crowd control',
          'Pulling 4+ without Evasion or Vanish ready',
        ],
      },
      dps: {
        estimate: 302,
        low: 248,
        high: 347,
        confidence: 'medium',
        sources: [
          {
            name: 'Sinister Strike',
            dps: 92,
          },
          {
            name: 'Main-hand swings',
            dps: 73,
          },
          {
            name: 'Off-hand swings',
            dps: 47,
          },
        ],
      },
    },
    assassination: {
      name: 'Assassination',
      icon: 'ability_rogue_eviscerate',
      prePull: ['Instant Poison main hand, Deadly Poison off hand', 'Stealth, come in from behind'],
      single: {
        opener: ['Ambush', 'Shank', 'Mutilate', 'Slice and Dice'],
        priority: [
          {
            spell: 'Shank',
            when: 'Venom not up / Energy fits',
          },
          {
            spell: 'Slice and Dice',
            when: 'under 2 s left',
          },
          {
            spell: 'Cold Blood',
            when: 'right before a 5-point Eviscerate',
          },
          {
            spell: 'Eviscerate',
            when: '4–5 combo points (or Expose Armor if missing)',
          },
          {
            spell: 'Mutilate',
            when: 'filler',
          },
        ],
        mechanics: [
          'Relentless Strikes: 20% per combo point → a 5-point finisher always refunds 25 Energy',
          'Seal Fate is 100% at 3/3',
          'Mutilate: 90% weapon damage, 2 combo points, +20% against a poisoned target',
          'Venom (after Shank): poison damage +30% and +20% apply chance for 6 s',
          'Deadly Poison V: 30% per hit, 23 every 3 s, stacks to 5',
          'Blood Splatter: Rupture lasts 6 s longer',
        ],
        tricks: [
          'Only use 5-point finishers so Relentless Strikes always fires',
          'Vanish → Ambush as a second opener',
        ],
        avoid: ['Cold Blood on a small finisher'],
      },
      aoe: {
        when: 'No real AoE — control and kill one at a time.',
        opener: ['Sap', 'Ambush', 'Mutilate', 'Slice and Dice'],
        priority: [
          {
            spell: 'Shank',
            when: 'on cooldown — Venom: +30% poison damage for 6 s',
          },
          {
            spell: 'Slice and Dice',
            when: 'keep it up',
          },
          {
            spell: 'Kidney Shot',
            when: 'on a second attacker (or Gouge)',
          },
          {
            spell: 'Mutilate',
            when: 'builder',
          },
          {
            spell: 'Cold Blood',
            when: 'before a 5-point Eviscerate',
          },
          {
            spell: 'Eviscerate',
            when: '5 points',
          },
        ],
        mechanics: [
          'Seal Fate: builder crits add a combo point',
          'Relentless Strikes: 20% per combo point to restore 25 Energy',
          'Improved Poisons: +10% apply chance',
        ],
        tricks: ['Blind or Gouge one mob, burst another, then Evasion'],
        avoid: ['Spreading Rupture across mobs'],
      },
      dps: {
        estimate: 337,
        low: 276,
        high: 388,
        confidence: 'low',
        sources: [
          {
            name: 'Mutilate',
            dps: 97,
          },
          {
            name: 'Main-hand swings',
            dps: 69,
          },
          {
            name: 'Deadly Poison',
            dps: 59,
          },
        ],
      },
    },
    subtlety: {
      name: 'Subtlety',
      icon: 'ability_stealth',
      prePull: ['Instant Poison main hand, Deadly Poison off hand', 'Stealth, come in from behind'],
      single: {
        opener: ['Premeditation', 'Ambush', 'Shank', 'Death Mark', 'Hemorrhage'],
        priority: [
          {
            spell: 'Ambush',
            when: 'Ghostly Strike window open',
          },
          {
            spell: 'Death Mark',
            when: '4–5 combo points',
          },
          {
            spell: 'Shank',
            when: '≤ 3 combo points (always +2)',
          },
          {
            spell: 'Ghostly Strike',
            when: 'on cooldown',
          },
          {
            spell: 'Eviscerate',
            when: '5 combo points while Death Mark cools',
          },
          {
            spell: 'Hemorrhage',
            when: 'filler (Backstab from behind)',
          },
        ],
        mechanics: [
          'Boot Knife 5/5: Shank always gives 2 combo points',
          'Death Mark: 25 Energy, 10 s cooldown. Stores 12% per combo point ×1.2 of your damage for 6 s, ignores armour, can crit',
          "Death Mark's cap: 63 + 102 per point + 0.04 × points × attack power",
          'Ghostly Strike: your next Ambush within 7 s works out of Stealth',
        ],
        tricks: [
          'Ghostly Strike → Ambush every 20 s',
          'Vanish → Premeditation → Ambush, then Preparation and do it again',
        ],
        avoid: ['Backstab from the front', 'Eviscerate when Death Mark is ready'],
      },
      aoe: {
        when: 'No AoE — a crowd-control spec. Sap, then kill in turn.',
        opener: ['Sap', 'Premeditation', 'Ambush', 'Hemorrhage'],
        priority: [
          {
            spell: 'Death Mark',
            when: '5 points, on the kill target',
          },
          {
            spell: 'Shank',
            when: 'on cooldown (+2 combo points)',
          },
          {
            spell: 'Hemorrhage',
            when: 'builder (Backstab from behind)',
          },
          {
            spell: 'Eviscerate',
            when: '5 points on a low mob',
          },
          {
            spell: 'Ghostly Strike',
            when: '+15% dodge while 2+ mobs hit you',
          },
        ],
        mechanics: [
          'Death Mark: stores your damage for 6 s, then deals it at once; bleeds are stored at double rate',
          'Ghostly Strike: next Ambush or Garrote works without Stealth',
          'Quick Getaway lets you keep one more Sap up',
        ],
        tricks: ['Preparation resets Vanish, Evasion and Sprint on messy pulls'],
        avoid: ['Fighting 3+ mobs at once'],
      },
      dps: {
        estimate: 292,
        low: 239,
        high: 336,
        confidence: 'low',
        sources: [
          {
            name: 'Death Mark',
            dps: 61,
          },
          {
            name: 'Ambush',
            dps: 53,
          },
          {
            name: 'Main-hand swings',
            dps: 53,
          },
        ],
      },
    },
  },
}
