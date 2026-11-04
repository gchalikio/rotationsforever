import type { ClassData } from '../../types'

export const warrior: ClassData = {
  id: 'warrior',
  name: 'Warrior',
  color: '#C69B6D',
  specs: {
    fury: {
      name: 'Fury',
      icon: 'ability_warrior_innerrage',
      prePull: [
        'Battle Shout',
        'Berserker Stance (+3% crit)',
        'Stand 8–25 yd away, ideally behind, for Charge',
      ],
      single: {
        opener: [
          'Charge',
          'Bloodrage',
          'Death Wish',
          'Bloodthirst',
          'Whirlwind',
          'Reckless Swings',
          'Sunder Armor',
          'Recklessness',
        ],
        priority: [
          {
            spell: 'Execute',
            when: 'target ≤ 20% — spends all your Rage',
          },
          {
            spell: 'Bloodthirst',
            when: 'on cooldown',
          },
          {
            spell: 'Whirlwind',
            when: 'on cooldown',
          },
          {
            spell: 'Reckless Swings',
            when: 'on cooldown (15 s)',
          },
          {
            spell: 'Sunder Armor',
            when: 'under 5 stacks or about to drop',
          },
          {
            spell: 'Heroic Strike',
            when: 'spare Rage — keep it queued',
          },
          {
            spell: 'Rend',
            when: 'missing and Rage to spare',
          },
        ],
        mechanics: [
          'Execute: 600 + 15 per extra Rage; crits ×2.2 with Impale',
          'While Heroic Strike is queued, your off-hand miss chance drops from 24% to 5%',
          'Rage comes from white damage after armour (7.5 × damage ÷ 230.6), so Sunder also feeds Rage',
          'Death Wish: +20% physical damage for 30 s',
          'Reckless Swings: costs 422 HP, your next 4 white hits give +5 Rage each, 15 s cooldown',
          'Sunder −450 armour per stack up to 5. Deep Wounds bleeds 60% of weapon average over 12 s on any crit',
          'Improved Whirlwind: −2 s cooldown, +30% damage. Flurry: +30% speed for 3 swings',
        ],
        tricks: [
          'Charge first, then Bloodrage (no global cooldown). Bloodrage first puts you in combat and blocks Charge',
          'Recklessness (+100% crit, 15 s) together with Death Wish',
          'Stop Heroic Strike as the target nears 20% to bank Rage for a big first Execute',
        ],
        avoid: [
          'Enrage — it only triggers when you get hit',
          'Berserker Rage without its talent',
          'Fighting from the front (dodges, parries)',
        ],
      },
      aoe: {
        when: '2 targets: Cleave instead of Heroic Strike. 3+ targets: full AoE.',
        opener: [
          'Charge',
          'Bloodrage',
          'Whirlwind',
          'Demoralizing Shout',
          'Death Wish',
          'Bloodthirst',
          'Whirlwind',
        ],
        priority: [
          {
            spell: 'Whirlwind',
            when: 'on cooldown — always first',
          },
          {
            spell: 'Bloodthirst',
            when: 'on cooldown, main target',
          },
          {
            spell: 'Reckless Swings',
            when: 'on cooldown for Rage',
          },
          {
            spell: 'Cleave',
            when: 'spare Rage — replaces Heroic Strike',
          },
          {
            spell: 'Demoralizing Shout',
            when: 'missing on the pack',
          },
          {
            spell: 'Execute',
            when: 'main target ≤ 20% and Whirlwind on cooldown',
          },
        ],
        mechanics: [
          'Whirlwind hits up to 4 enemies within 8 yd — in Forever with BOTH weapons',
          'Improved Whirlwind: −2 s cooldown; its +30% only applies to the closest enemy',
          'Cleave hits your target and one more',
          'Booming Voice 5/5: shouts reach 15 yd and cost 25% less Rage',
          'Whirlwind crits keep Flurry up',
        ],
        tricks: [
          'Death Wish + Recklessness on big packs',
          'Stand in the middle of the pack so every enemy is inside 8 yd',
        ],
        avoid: ['Heroic Strike on 2+ targets', 'Leaving Berserker Stance'],
      },
      dps: {
        estimate: 357,
        low: 303,
        high: 410,
        confidence: 'medium',
        sources: [
          {
            name: 'Main-hand swings',
            dps: 105,
          },
          {
            name: 'Execute',
            dps: 77,
          },
          {
            name: 'Off-hand swings',
            dps: 70,
          },
        ],
      },
    },
    arms: {
      name: 'Arms',
      icon: 'ability_warrior_savageblow',
      prePull: ['Battle Shout', 'Stand 8–25 yd away, ideally behind'],
      single: {
        opener: ['Charge', 'Bloodrage', 'Rend', 'Mortal Strike', 'Sunder Armor', 'Slam'],
        priority: [
          {
            spell: 'Execute',
            when: 'target ≤ 20%',
          },
          {
            spell: 'Mortal Strike',
            when: 'on cooldown',
          },
          {
            spell: 'Overpower',
            when: 'when lit',
          },
          {
            spell: 'Slam',
            when: 'on cooldown',
          },
          {
            spell: 'Rend',
            when: 'missing (feeds Bloodthrill)',
          },
          {
            spell: 'Sunder Armor',
            when: 'under 5 stacks',
          },
          {
            spell: 'Heroic Strike',
            when: 'spare Rage only',
          },
        ],
        mechanics: [
          "Improved Slam 2/2: 1.0 s cast, 10 s cooldown, doesn't reset your swing",
          'Bloodthrill: 20% of main-hand hits on a Rended target light Overpower',
          'Overpower and Revenge share a 5 s cooldown; a dodge lights Overpower for 4 s',
          'Weaponmaster 5/5 with a sword: 5% chance for an extra swing',
          'Two-Handed Weapon Specialization: +6%',
          'Berserker Stance: +3% crit for Arms too',
        ],
        tricks: [
          'From behind there are no dodges, so Rend + Bloodthrill is your Overpower source — keep Rend up',
          'Full Sunder stacks also raise your Rage income',
        ],
        avoid: [
          'Thunder Clap and Sweeping Strikes on one target',
          'Heroic Strike that leaves no Rage for Mortal Strike or Slam',
        ],
      },
      aoe: {
        when: '2+ targets: Sweeping Strikes. 3+ targets: full AoE.',
        opener: [
          'Charge',
          'Bloodrage',
          'Sweeping Strikes',
          'Thunder Clap',
          'Berserker Stance',
          'Whirlwind',
          'Mortal Strike',
        ],
        priority: [
          {
            spell: 'Sweeping Strikes',
            when: 'on cooldown with 2+ enemies (Battle Stance)',
          },
          {
            spell: 'Whirlwind',
            when: 'on cooldown, especially while Sweeping Strikes is up',
          },
          {
            spell: 'Mortal Strike',
            when: 'on cooldown — Sweeping Strikes copies it',
          },
          {
            spell: 'Thunder Clap',
            when: 'slow missing (Battle Stance)',
          },
          {
            spell: 'Cleave',
            when: 'spare Rage',
          },
          {
            spell: 'Demoralizing Shout',
            when: 'missing',
          },
        ],
        mechanics: [
          'Sweeping Strikes (Forever): your next 5 melee attacks hit an extra nearby enemy, lasts 20 s',
          'Thunder Clap (Forever): enemies attack 20% slower for 30 s',
          'Improved Tactical Mastery 3/3: keep up to 15 extra Rage when you change stance',
          'Whirlwind: up to 4 enemies, 8 yd, both weapons',
        ],
        tricks: [
          'Sweeping Strikes → Berserker Stance → Whirlwind: one Whirlwind can spend several charges',
          'Keep Rend on the main target so Bloodthrill still lights Overpower',
        ],
        avoid: [
          'Sweeping Strikes on one target',
          'Changing stance with more Rage than you can keep',
        ],
      },
      dps: {
        estimate: 181,
        low: 154,
        high: 209,
        confidence: 'medium',
        sources: [
          {
            name: 'Main-hand swings',
            dps: 91,
          },
          {
            name: 'Slam',
            dps: 29,
          },
          {
            name: 'Overpower',
            dps: 17,
          },
        ],
      },
    },
    protection: {
      name: 'Protection',
      icon: 'ability_warrior_defensivestance',
      prePull: [
        'Battle Shout',
        'Defensive Stance when tanking; Battle/Berserker Stance when you only need damage (+11%)',
      ],
      single: {
        opener: ['Charge', 'Bloodrage', 'Shield Slam', 'Sunder Armor', 'Revenge', 'Rend'],
        priority: [
          {
            spell: 'Shield Block',
            when: 'when taking hits — it lights Revenge',
          },
          {
            spell: 'Shield Slam',
            when: 'on cooldown',
          },
          {
            spell: 'Revenge',
            when: 'when lit',
          },
          {
            spell: 'Sunder Armor',
            when: 'under 5 stacks',
          },
          {
            spell: 'Execute',
            when: 'target ≤ 20%',
          },
          {
            spell: 'Rend',
            when: 'missing',
          },
          {
            spell: 'Heroic Strike',
            when: 'spare Rage',
          },
        ],
        mechanics: [
          'Defensive Stance: −10% damage dealt',
          'Shield Slam adds your block value (doubled on a crit); Bastion +10% with a shield',
          'Overpower and Revenge share a 5 s cooldown',
        ],
        tricks: ['When nothing is hitting you, leave Defensive Stance for about +11% damage'],
        avoid: ["Concussion Blow for damage — it's a stun"],
      },
      aoe: {
        when: '2+ targets.',
        opener: [
          'Charge',
          'Bloodrage',
          'Thunder Clap',
          'Defensive Stance',
          'Demoralizing Shout',
          'Shield Slam',
          'Revenge',
          'Cleave',
        ],
        priority: [
          {
            spell: 'Shield Block',
            when: 'taking hits — lights Revenge',
          },
          {
            spell: 'Revenge',
            when: 'when lit',
          },
          {
            spell: 'Shield Slam',
            when: 'on cooldown',
          },
          {
            spell: 'Thunder Clap',
            when: 'slow missing on the pack',
          },
          {
            spell: 'Demoralizing Shout',
            when: 'missing',
          },
          {
            spell: 'Cleave',
            when: 'spare Rage, keep it queued',
          },
          {
            spell: 'Sunder Armor',
            when: 'tab between loose mobs',
          },
        ],
        mechanics: [
          'Defensive Stance: +80% threat (Forever hotfix, was 30%)',
          'Thunder Clap: −20% attack speed for 30 s',
          'Cleave hits 2 targets',
          'Bastion: +10% damage with a shield',
        ],
        tricks: [
          'Tab-Sunder loose mobs between Cleaves',
          'Retaliation on a big melee pull',
          'Shield Wall / Last Stand when overwhelmed',
        ],
        avoid: ['Whirlwind — needs Berserker Stance and drops your mitigation'],
      },
      dps: {
        estimate: 114,
        low: 97,
        high: 134,
        confidence: 'low',
        sources: [
          {
            name: 'Melee swings',
            dps: 77,
          },
          {
            name: 'Shield Slam',
            dps: 24,
          },
          {
            name: 'Execute',
            dps: 7,
          },
        ],
      },
    },
  },
}
