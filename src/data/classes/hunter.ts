import type { ClassData } from '../../types'

export const hunter: ClassData = {
  id: 'hunter',
  name: 'Hunter',
  color: '#AAD372',
  specs: {
    'beast-mastery': {
      name: 'Beast Mastery',
      icon: 'ability_hunter_beasttaming',
      prePull: ['Aspect of the Hawk', 'Pet out and happy'],
      single: {
        opener: [
          "Hunter's Mark",
          'Bestial Wrath',
          'Intimidation',
          'Serpent Sting',
          'Arcane Shot',
          'Multi-Shot',
          'Aimed Shot',
        ],
        priority: [
          {
            spell: 'Bestial Wrath',
            when: 'on cooldown (no global cooldown)',
          },
          {
            spell: 'Intimidation',
            when: 'on cooldown',
          },
          {
            spell: "Hunter's Mark",
            when: 'missing',
          },
          {
            spell: 'Serpent Sting',
            when: 'missing',
          },
          {
            spell: 'Arcane Shot',
            when: 'on cooldown',
          },
          {
            spell: 'Multi-Shot',
            when: 'on cooldown',
          },
          {
            spell: 'Aimed Shot',
            when: 'right after an Auto Shot fires',
          },
        ],
        mechanics: [
          "Hunter's Mark: +143 ranged attack power",
          'Multi-Shot: instant, 6 s cooldown',
          "Auto Shot pauses while you cast or move and fires no sooner than 0.5 s after a cast ends. Instants don't delay it",
          'Bestial Wrath: pet +50% damage for 18 s',
          "Intimidation: the pet's next hit stuns 3 s with +100% crit",
          "Your pet's opening Charge adds +490 attack power to its first hit; pet crits trigger Frenzy (+30% attack speed, 8 s)",
        ],
        tricks: [
          'Start Aimed Shot just after an Auto Shot so you only lose the 0.5 s wind-up',
          'Mark first — it also sends the pet in',
        ],
        avoid: ['Moving while shooting', 'Casting Aimed Shot just before an Auto Shot is due'],
      },
      aoe: {
        when: '3+ targets.',
        opener: ['Explosive Trap', "Hunter's Mark", 'Multi-Shot', 'Bestial Wrath', 'Volley'],
        priority: [
          {
            spell: 'Explosive Trap',
            when: 'trap cooldown ready and the pack is coming',
          },
          {
            spell: 'Multi-Shot',
            when: 'on cooldown',
          },
          {
            spell: 'Volley',
            when: '3+ grouped and safe to channel',
          },
          {
            spell: 'Bestial Wrath',
            when: 'on cooldown (also Intimidation)',
          },
          {
            spell: 'Arcane Shot',
            when: 'filler',
          },
        ],
        mechanics: [
          'Multi-Shot (Forever): instant, 6 s cooldown, 3 targets',
          'Volley: 8 yd circle on the ground, 35 yd range',
          'Explosive Trap (Forever): 208–264 Fire + 330 over 20 s to everything within 10 yd, leaves burning ground',
          'All traps share one 30 s cooldown; they arm 2 s after you lay them in combat',
        ],
        tricks: ['Let the pet hold the pack, then Volley onto it'],
        avoid: [
          'Moving while channeling Volley',
          'Spending the shared trap cooldown on Freezing Trap when you need damage',
        ],
      },
      dps: {
        estimate: 263,
        low: 210,
        high: 315,
        confidence: 'low',
        sources: [
          {
            name: 'Auto Shot',
            dps: 76,
          },
          {
            name: 'Pet melee',
            dps: 63,
          },
          {
            name: 'Arcane Shot',
            dps: 46,
          },
        ],
      },
    },
    marksmanship: {
      name: 'Marksmanship',
      icon: 'ability_marksmanship',
      prePull: ['Aspect of the Hawk', 'Trueshot Aura', 'No pet (Lone Wolf)'],
      single: {
        opener: [
          'Rapid Fire',
          "Hunter's Mark",
          'Serpent Sting',
          'Arcane Shot',
          'Multi-Shot',
          'Aimed Shot',
        ],
        priority: [
          {
            spell: 'Rapid Fire',
            when: 'on cooldown',
          },
          {
            spell: "Hunter's Mark",
            when: 'missing',
          },
          {
            spell: 'Serpent Sting',
            when: 'missing',
          },
          {
            spell: 'Arcane Shot',
            when: 'on cooldown',
          },
          {
            spell: 'Multi-Shot',
            when: 'on cooldown',
          },
          {
            spell: 'Aimed Shot',
            when: 'right after an Auto Shot (or Sniper Shot)',
          },
        ],
        mechanics: [
          'Lone Wolf: +20% damage with no pet',
          'Rapid Fire: +40% attack speed for 15 s, 3 min cooldown with Rapid Killing',
          'Improved Arcane Shot: up to −1.5 s cooldown',
          "Sniper Shot's flat damage was doubled in a hotfix",
          "Rapid Killing's damage bonus needs a kill",
        ],
        tricks: [
          'During Rapid Fire, Auto Shots come faster — lean on instants then',
          'Start Aimed Shot / Sniper Shot just after an Auto Shot',
        ],
        avoid: ['Saving Rapid Fire', 'Moving while shooting'],
      },
      aoe: {
        when: '3+ targets.',
        opener: ['Explosive Trap', 'Rapid Fire', 'Multi-Shot', 'Volley', 'Multi-Shot'],
        priority: [
          {
            spell: 'Rapid Fire',
            when: 'on cooldown',
          },
          {
            spell: 'Multi-Shot',
            when: 'on cooldown',
          },
          {
            spell: 'Volley',
            when: '3+ grouped',
          },
          {
            spell: 'Explosive Trap',
            when: '30 s cooldown ready',
          },
          {
            spell: 'Arcane Shot',
            when: 'main target in the gaps (or Aimed Shot)',
          },
        ],
        mechanics: [
          'Barrage 3/3: +15% Multi-Shot, Aimed Shot and Volley',
          'Lone Wolf: nothing holds the pack — trap or kite',
          'Multi-Shot: instant, 6 s, 3 targets',
        ],
        tricks: ['Pull the pack across Explosive Trap, then Volley on the burning ground'],
        avoid: ['Long Aimed Shot casts while mobs close in'],
      },
      dps: {
        estimate: 264,
        low: 211,
        high: 316,
        confidence: 'low',
        sources: [
          {
            name: 'Auto Shot',
            dps: 119,
          },
          {
            name: 'Arcane Shot',
            dps: 54,
          },
          {
            name: 'Multi-Shot',
            dps: 31,
          },
        ],
      },
    },
    survival: {
      name: 'Survival',
      icon: 'ability_hunter_swiftstrike',
      prePull: ['Aspect of the Hawk', "Hunter's Mark"],
      single: {
        opener: [
          "Hunter's Mark",
          'Serpent Sting',
          'Arcane Shot',
          'Immolation Trap',
          'Raptor Strike',
          'Strider Kick',
        ],
        priority: [
          {
            spell: 'Mongoose Bite',
            when: 'when lit',
          },
          {
            spell: 'Immolation Trap',
            when: 'off cooldown, standing within 3 yd',
          },
          {
            spell: 'Raptor Strike',
            when: 'on cooldown',
          },
          {
            spell: 'Strider Kick',
            when: 'on cooldown',
          },
          {
            spell: "Hunter's Mark",
            when: 'missing',
          },
          {
            spell: 'Serpent Sting',
            when: 'missing',
          },
        ],
        mechanics: [
          'Traps spring when the target is within ~3 yd and arm 2 s after you lay them in combat',
          'All traps share one 30 s cooldown',
          'Expose Prey: each hit on a Marked target has 10% to light Mongoose Bite for 10 s',
          'Lacerating Strikes: Mongoose Bite also bleeds 40% of its hit over 21 s',
          'Resourcefulness: −60% cost on melee abilities and traps',
        ],
        tricks: [
          "From behind there are no dodges, so Mongoose Bite only lights through Expose Prey — keep Hunter's Mark up",
        ],
        avoid: ['Laying traps from 3–5 yd', 'Wing Clip for damage'],
      },
      aoe: {
        when: '3+ targets. Survival has the strongest trap AoE.',
        opener: ['Explosive Trap', 'Multi-Shot', 'Volley', 'Raptor Strike', 'Strider Kick'],
        priority: [
          {
            spell: 'Explosive Trap',
            when: 'on cooldown (18 s with talent)',
          },
          {
            spell: 'Multi-Shot',
            when: 'on cooldown',
          },
          {
            spell: 'Volley',
            when: 'at range, 3+ grouped',
          },
          {
            spell: 'Mongoose Bite',
            when: 'when lit',
          },
          {
            spell: 'Raptor Strike',
            when: 'on cooldown (also Strider Kick)',
          },
        ],
        mechanics: [
          "Survivalist's Discipline 2/2: trap cooldown 30 → 18 s",
          'Clever Traps 2/2: Explosive and Immolation Trap +30% damage',
          'Resourcefulness: traps and melee −60% mana',
          'Immolation Trap is single-target — use Explosive Trap on packs',
        ],
        tricks: ['Lay Explosive Trap at your feet, let the pack run onto it and fight in the fire'],
        avoid: ["Laying traps the mobs won't reach", 'Immolation Trap on a pack'],
      },
      dps: {
        estimate: 194,
        low: 155,
        high: 233,
        confidence: 'low',
        sources: [
          {
            name: 'Raptor Strike',
            dps: 57,
          },
          {
            name: 'Serpent Sting',
            dps: 41,
          },
          {
            name: 'Melee swings',
            dps: 32,
          },
        ],
      },
    },
  },
}
