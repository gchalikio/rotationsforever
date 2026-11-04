import type { ClassData } from '../../types'

export const mage: ClassData = {
  id: 'mage',
  name: 'Mage',
  color: '#3FC7EB',
  specs: {
    frost: {
      name: 'Frost',
      icon: 'spell_frost_frostbolt02',
      prePull: [
        'Ice Armor, Arcane Intellect',
        'Ice Barrier just before the pull (its 60 s starts on press)',
        'Stay within ~10 yd so Frost Nova and Cone of Cold reach',
      ],
      single: {
        opener: ['Ice Barrier', 'Frost Nova', 'Frostbolt + Ice Lance', 'Frostbolt'],
        priority: [
          {
            spell: 'Ice Barrier',
            when: 'not up',
          },
          {
            spell: 'Ice Lance',
            when: 'target Frozen or Fingers of Frost up',
          },
          {
            spell: 'Frost Nova',
            when: 'ready and target not frozen → Frostbolt + queued Ice Lance',
          },
          {
            spell: 'Cold Snap',
            when: 'Frost Nova and Ice Lance both on cooldown',
          },
          {
            spell: 'Cone of Cold',
            when: "Winter's Chill at 4–5 stacks",
          },
          {
            spell: 'Frostbolt',
            when: 'filler',
          },
          {
            spell: 'Mana Ruby',
            when: 'missing 1,200+ mana, between casts',
          },
        ],
        mechanics: [
          'Ice Barrier: +15% Frost damage for 1 min, +5% more while the shield holds',
          'Ice Lance: +300% damage to Frozen targets. Fingers of Frost: your next 2 damage spells count as Frozen',
          'Ice Lance and Fire Blast share an 8 s cooldown',
          "Frost Nova's own damage never breaks it; other hits break it with a chance of damage ÷ 1,350",
          'Frostbite: 15% chance to freeze for 5 s on chill — damage does NOT break it',
          'A second Frost Nova within 15 s lasts half as long',
          "Winter's Chill: +20% per stack (max 5) on your next Cone of Cold",
          'Frostbolt: 2.5 s cast with Improved Frostbolt',
        ],
        tricks: [
          'Frost Nova → Frostbolt, then queue Ice Lance in the last 0.4 s of the cast: both land as Frozen (Ice Lance flies faster)',
          'Inside a Frostbite freeze, every Frostbolt gets Shatter crit and nothing breaks it',
          'Cold Snap also resets Ice Lance → a second Frost Nova + Ice Lance',
        ],
        avoid: [
          'Cone of Cold or Ice Lance alone right after Frost Nova (wastes the freeze)',
          'Fire Blast — locks Ice Lance for 8 s',
          'Blizzard and Arcane Explosion on one target',
        ],
      },
      aoe: {
        when: '3+ stacked enemies. Frost is the strongest controlled AoE.',
        opener: ['Frost Nova', 'Blizzard', 'Blizzard', 'Cone of Cold'],
        priority: [
          {
            spell: 'Frost Nova',
            when: 'enemies on you and not frozen — then step back ~10 yd',
          },
          {
            spell: 'Ice Lance',
            when: 'Fingers of Frost up or target frozen',
          },
          {
            spell: 'Cone of Cold',
            when: 'pack in front of you',
          },
          {
            spell: 'Cold Snap',
            when: 'Frost Nova on cooldown and the pack is on you',
          },
          {
            spell: 'Blizzard',
            when: 'pack at range or rooted — the filler',
          },
          {
            spell: 'Arcane Explosion',
            when: 'finishing low mobs on you',
          },
        ],
        mechanics: [
          'Blizzard: 1,400 mana, 1,168 Frost over 8 s, 8 yd circle',
          'Improved Blizzard: ticks slow 15/25/40% — and chills can proc Frostbite and Fingers of Frost',
          'Arctic Reach: Frost Nova and Cone of Cold radius +10/20%, Blizzard range +10/20%',
          'Each hit can break Frost Nova (chance = damage ÷ 1,350)',
        ],
        tricks: [
          'Frost Nova → step back → Blizzard on the rooted pack; Ice Lance the Fingers of Frost procs',
          "Frostbolt one mob to stack Winter's Chill before Cone of Cold",
        ],
        avoid: [
          'Blizzard while the pack is hitting you',
          'Expecting Frost Nova to hold through heavy damage',
        ],
      },
      dps: {
        estimate: 334,
        low: 285,
        high: 355,
        confidence: 'medium',
        sources: [
          {
            name: 'Frostbolt',
            dps: 236,
          },
          {
            name: 'Ice Lance',
            dps: 92,
          },
          {
            name: 'Frost Nova',
            dps: 7,
          },
        ],
      },
    },
    fire: {
      name: 'Fire',
      icon: 'spell_fire_firebolt02',
      prePull: ['Mage Armor or Ice Armor, Arcane Intellect'],
      single: {
        opener: ['Scorch', 'Scorch', 'Scorch', 'Fire Blast', 'Pyroblast', 'Fireball'],
        priority: [
          {
            spell: 'Scorch',
            when: 'Fire Vulnerability under 5 stacks or < 3 s left',
          },
          {
            spell: 'Pyroblast',
            when: 'Heating Up ≥ 2 (3 is best)',
          },
          {
            spell: 'Ice Lance',
            when: 'Fingers of Frost up',
          },
          {
            spell: 'Fire Blast',
            when: 'ready',
          },
          {
            spell: 'Frostfire Bolt',
            when: 'filler (or Fireball)',
          },
        ],
        mechanics: [
          'Fire Vulnerability: +3% Fire damage per stack, 5 stacks, 30 s',
          'Heating Up: Pyroblast cast −25% per stack (max −75%). Fire Blast always adds a stack, crits add another',
          'Fireball / Frostfire Bolt: 3 s − 0.5 with Accelerant',
          "Frostfire Bolt's slow can proc Fingers of Frost",
          'Master of Elements refunds mana on Fire and Frost crits',
        ],
        tricks: [
          'Keep 5 Scorch stacks for the whole fight',
          'Open with Frost Nova so the first Scorches get Shatter crits',
        ],
        avoid: [
          'Flamestrike and Blizzard on one target',
          'Fire Blast when a Fingers of Frost Ice Lance is waiting',
        ],
      },
      aoe: {
        when: '3+ enemies.',
        opener: ['Flamestrike', 'Flamestrike', 'Blast Wave', 'Frost Nova', 'Flamestrike'],
        priority: [
          {
            spell: 'Blast Wave',
            when: 'enemies in melee',
          },
          {
            spell: 'Frost Nova',
            when: 'enemies on you',
          },
          {
            spell: 'Flamestrike',
            when: 'pack rooted or stacked',
          },
          {
            spell: 'Cone of Cold',
            when: 'pack in front of you',
          },
          {
            spell: 'Arcane Explosion',
            when: 'finish mobs on you',
          },
        ],
        mechanics: [
          "Flamestrike (Forever): only a 5 yd circle — smaller than Blizzard's 8 yd",
          'Improved Flamestrike: +5/10/15% crit',
          'Impact: Fire hits have 3/7/10% to stun for 2 s',
          "Heating Up doesn't build from Flamestrike or Blast Wave",
        ],
        tricks: ['Presence of Mind → instant Flamestrike'],
        avoid: [
          'Missing with the tight 5 yd Flamestrike',
          'Casting with mobs on you — Frost Nova first',
        ],
      },
      dps: {
        estimate: 316,
        low: 237,
        high: 385,
        confidence: 'low',
        sources: [
          {
            name: 'Pyroblast',
            dps: 129,
          },
          {
            name: 'Fire Blast',
            dps: 76,
          },
          {
            name: 'Fireball',
            dps: 70,
          },
        ],
      },
    },
    arcane: {
      name: 'Arcane',
      icon: 'spell_holy_magicalsentry',
      prePull: ['Mage Armor (keeps mana regen while casting)', 'Arcane Intellect'],
      single: {
        opener: [
          'Arcane Power',
          'Arcane Blast ×4',
          'Presence of Mind + Pyroblast',
          'Fire Blast',
          'Arcane Missiles',
        ],
        priority: [
          {
            spell: 'Arcane Blast',
            when: 'fewer than 4 stacks',
          },
          {
            spell: 'Arcane Missiles',
            when: 'Missile Barrage up',
          },
          {
            spell: 'Arcane Blast',
            when: 'Clearcasting up',
          },
          {
            spell: 'Presence of Mind',
            when: 'ready → Pyroblast',
          },
          {
            spell: 'Fire Blast',
            when: 'ready',
          },
          {
            spell: 'Arcane Blast',
            when: 'filler',
          },
        ],
        mechanics: [
          "Arcane Blast (hotfix): each stack = 12% of Intellect as spell power for ALL spells, 4 stacks, 18 s from the first — doesn't refresh",
          'Missile Barrage: Arcane Blast 40%, other spells 20% → free, half-length Arcane Missiles',
          'Arcane Power: +30% damage and +30% cost for 15 s',
          'Clearcasting: next damage spell is free',
          'Improved Fire Blast −2 s; Incineration +10% crit on Fire Blast and Arcane Blast',
        ],
        tricks: [
          'Spend Clearcasting on a 4-stack Arcane Blast, never on free Missile Barrage Missiles',
          'Rebuild 4 stacks only after the 18 s run out',
          'Presence of Mind on Pyroblast (your longest cast)',
        ],
        avoid: ['Arcane Explosion on one target'],
      },
      aoe: {
        when: '3+ enemies in melee range.',
        opener: [
          'Frost Nova',
          'Arcane Power',
          'Arcane Explosion',
          'Arcane Explosion',
          'Cone of Cold',
        ],
        priority: [
          {
            spell: 'Frost Nova',
            when: 'the pack reaches you',
          },
          {
            spell: 'Arcane Power',
            when: '4+ mobs',
          },
          {
            spell: 'Arcane Explosion',
            when: 'mobs within ~10 yd — spam',
          },
          {
            spell: 'Cone of Cold',
            when: 'pack in front',
          },
          {
            spell: 'Blizzard',
            when: 'mobs at range or rooted',
          },
        ],
        mechanics: [
          'Arcane Explosion: ~238–258 Arcane around you, ~390 mana',
          'Arcane Instability: +3% damage and crit',
          'Clearcasting gives a free Arcane Explosion',
        ],
        tricks: ['Spend Clearcasting procs on Arcane Explosion'],
        avoid: [
          'Arcane Explosion spam without a root (you take every hit)',
          'Pulling more than your mana allows',
        ],
      },
      dps: {
        estimate: 259,
        low: 194,
        high: 465,
        confidence: 'low',
        sources: [
          {
            name: 'Fire Blast',
            dps: 89,
          },
          {
            name: 'Arcane Missiles',
            dps: 62,
          },
          {
            name: 'Arcane Blast',
            dps: 48,
          },
        ],
      },
    },
  },
}
