import type { ClassData } from '../../types'

export const paladin: ClassData = {
  id: 'paladin',
  name: 'Paladin',
  color: '#F48CBA',
  specs: {
    retribution: {
      name: 'Retribution',
      icon: 'spell_holy_auraoflight',
      prePull: [
        'Blessing of Might',
        'Retribution Aura',
        'Seal of Righteousness',
        'Get behind the target',
      ],
      single: {
        opener: [
          'Seal of the Crusader',
          'Judgement',
          'Seal of Righteousness',
          'Holy Strike',
          'Consecration',
        ],
        priority: [
          {
            spell: 'Hammer of Wrath',
            when: 'target ≤ 20%',
          },
          {
            spell: 'Seal swap',
            when: 'after 3 white swings under the current seal (Seal of Righteousness ↔ Seal of Command)',
          },
          {
            spell: 'Hammer of Justice',
            when: 'Seal of Command up and Judgement ready within ~1.5 s',
          },
          {
            spell: 'Judgement',
            when: 'on cooldown',
          },
          {
            spell: 'Holy Strike',
            when: 'on cooldown',
          },
          {
            spell: 'Consecration',
            when: 'on cooldown',
          },
        ],
        mechanics: [
          'Unsealed Wrath: each landed swing stores your seal (max 3, 15 s). A swing under a DIFFERENT seal fires every stored copy',
          'Seal of Command procs at most once per second; stored Righteousness copies all land',
          'Judgement keeps your seal up; Judgement of Command hits harder on a stunned target',
          "Judgement of the Crusader adds 161 Holy × the hit's coefficient (Judgement / Holy Strike 0.429)",
          'Sacred Arbiter: Holy Strike refreshes your Judgements and deals +20%',
          'Vengeance: +3% physical and Holy per crit, 5 stacks, 30 s',
          'Exorcism only works on Undead and Demons',
        ],
        tricks: [
          'Seal twist: 3 swings under Righteousness → Seal of Command → the next swing fires 3 Righteousness hits plus a Command roll. Then 3 swings and swap back',
          'Turn auto-attack on before your first Judgement',
        ],
        avoid: ['Letting stored seal stacks run out (15 s)', 'Fighting from the front'],
      },
      aoe: {
        when: '3+ targets. Retribution AoE is weak and limited by mana.',
        opener: ['Seal of Righteousness', 'Judgement', 'Consecration', 'Holy Strike'],
        priority: [
          {
            spell: 'Consecration',
            when: 'on cooldown while 3+ stand in it',
          },
          {
            spell: 'Holy Wrath',
            when: 'only on Undead / Demon packs',
          },
          {
            spell: 'Judgement',
            when: 'on cooldown, main target',
          },
          {
            spell: 'Holy Strike',
            when: 'on cooldown',
          },
          {
            spell: 'Seal swap',
            when: 'Unsealed Wrath twist (Seal of Righteousness ↔ Seal of Command), as in single target',
          },
          {
            spell: 'Hammer of Wrath',
            when: 'any target ≤ 20%',
          },
        ],
        mechanics: [
          'Consecration: 8 yd area under you, 8 s; only hits enemies inside it and in line of sight',
          'Holy Wrath (Forever) only hits Undead and Demons within 20 yd',
          'Seals, Judgement and Holy Strike are single-target',
          'Retribution Aura damages every attacker',
        ],
        tricks: ['Fight inside your own Consecration'],
        avoid: [
          "Consecration where mobs won't stand",
          'Holy Wrath or Exorcism on Humanoids / Beasts',
        ],
      },
      dps: {
        estimate: 327,
        low: 302,
        high: 361,
        confidence: 'low',
        sources: [
          {
            name: 'Melee swings',
            dps: 89,
          },
          {
            name: 'Holy Strike',
            dps: 58,
          },
          {
            name: 'Judgement',
            dps: 56,
          },
        ],
      },
    },
    protection: {
      name: 'Protection',
      icon: 'spell_holy_devotionaura',
      prePull: ['Blessing of Kings', 'Righteous Fury when tanking', 'Seal of Fury'],
      single: {
        opener: ['Holy Shield', 'Holy Strike', 'Judgement', 'Swift Judgement', 'Consecration'],
        priority: [
          {
            spell: 'Holy Shield',
            when: "whenever it's not up",
          },
          {
            spell: 'Holy Strike',
            when: 'on cooldown',
          },
          {
            spell: 'Judgement',
            when: 'on cooldown, then Swift Judgement',
          },
          {
            spell: 'Consecration',
            when: 'on cooldown',
          },
          {
            spell: 'Hammer of Wrath',
            when: 'target ≤ 20%',
          },
          {
            spell: 'Seal of Fury',
            when: 'before it drops',
          },
        ],
        mechanics: [
          "Shieldsworn: Holy Strike −4 s cooldown, and every Holy Strike with Holy Shield up deals Holy Shield's damage for free",
          'Holy Shield deals damage on each block',
          "Seal of Fury's absorb needs a shield equipped",
          'Swift Judgement is its own button with its own cooldown',
        ],
        tricks: ['Never let Holy Shield drop — every Holy Strike without it loses that damage'],
        avoid: ['Hammer of Justice for damage'],
      },
      aoe: {
        when: '2+ targets.',
        opener: [
          'Righteous Fury',
          'Seal of Fury',
          'Holy Shield',
          'Consecration',
          'Holy Strike',
          'Judgement',
          'Swift Judgement',
        ],
        priority: [
          {
            spell: 'Holy Shield',
            when: 'never let it drop',
          },
          {
            spell: 'Consecration',
            when: 'on cooldown',
          },
          {
            spell: 'Holy Strike',
            when: 'on cooldown',
          },
          {
            spell: 'Judgement',
            when: 'on cooldown, then Swift Judgement',
          },
          {
            spell: 'Holy Wrath',
            when: 'Undead / Demon packs',
          },
          {
            spell: 'Hammer of Wrath',
            when: 'target ≤ 20%',
          },
        ],
        mechanics: [
          'Holy Shield (Forever): +30% block for 10 s, 4 charges, Holy damage on every block — your threat on each attacker',
          "Shieldsworn: Holy Strike triggers Holy Shield's damage without spending a charge",
          'Reckoning: an extra attack on 40% of blocks, stores up to 4',
          'Consecration: 8 yd area, line of sight needed',
        ],
        tricks: [
          'Pull, stand still so they gather on you, then Consecration',
          'Retribution Aura when tanking packs',
        ],
        avoid: ['Hammer of Justice on a pack mob', 'Running dry on Consecration casts'],
      },
      dps: {
        estimate: 164,
        low: 118,
        high: 189,
        confidence: 'low',
        sources: [
          {
            name: 'Melee swings',
            dps: 55,
          },
          {
            name: 'Judgement',
            dps: 31,
          },
          {
            name: 'Holy Strike',
            dps: 25,
          },
        ],
      },
    },
    holy: {
      name: 'Holy',
      icon: 'spell_holy_holybolt',
      prePull: ['Blessing of Kings', 'Seal of the Crusader'],
      single: {
        opener: [
          'Consecration',
          'Judgement',
          'Seal of Righteousness',
          'Divine Favor',
          "Light's Vigil",
          'Holy Shock',
          'Holy Shock',
        ],
        priority: [
          {
            spell: "Light's Vigil",
            when: 'Holy Shock ready → then Holy Shock',
          },
          {
            spell: 'Holy Shock',
            when: 'on cooldown',
          },
          {
            spell: 'Consecration',
            when: 'keep it under the target',
          },
          {
            spell: 'Judgement',
            when: 'on cooldown',
          },
          {
            spell: 'Hammer of Wrath',
            when: 'target ≤ 20%',
          },
          {
            spell: 'Melee',
            when: 'from behind for the rest',
          },
        ],
        mechanics: [
          "Light's Vigil on the target: the next Holy Shock adds 380–410 Holy, triggers no cooldown and refunds 75% mana — so Holy Shock fires twice in a row",
          'Consecrated Ground: +10% to your Holy hits for 8 s once the target stands in Consecration',
          'Divine Favor: the next Holy Shock crits; Holy Power raises the crit to ×1.75',
          'Judgement of the Crusader adds ~69 to each Holy Shock and Judgement',
        ],
        tricks: [
          'Lay Consecration and Judgement of the Crusader BEFORE the Divine Favor + Vigil + double Holy Shock burst',
        ],
        avoid: ['Holy Shock on yourself (it heals)', 'Exorcism on non-Undead/Demons'],
      },
      aoe: {
        when: '3+ targets. Consecration is your only real AoE.',
        opener: ['Seal of Righteousness', 'Consecration', 'Judgement', 'Holy Shock'],
        priority: [
          {
            spell: 'Consecration',
            when: 'on cooldown under the pack',
          },
          {
            spell: 'Holy Wrath',
            when: 'Undead / Demon packs',
          },
          {
            spell: "Light's Vigil",
            when: '→ Holy Shock burst on one target',
          },
          {
            spell: 'Judgement',
            when: 'on cooldown',
          },
          {
            spell: 'Melee',
            when: 'the rest',
          },
        ],
        mechanics: [
          'Consecrated Ground 2/2: +10% Holy damage against the first 4 enemies in your Consecration',
          "Holy Shock and Light's Vigil are single-target",
          'Holy Wrath: Undead and Demons only, 20 yd',
        ],
        tricks: [
          "Consecrated Ground's +10% also boosts Holy Shock and Judgement on mobs inside it",
        ],
        avoid: ['Big solo pulls — heal or kite instead'],
      },
      dps: {
        estimate: 205,
        low: 174,
        high: 235,
        confidence: 'low',
        sources: [
          {
            name: 'Melee swings',
            dps: 49,
          },
          {
            name: 'Judgement',
            dps: 39,
          },
          {
            name: 'Holy Shock',
            dps: 37,
          },
        ],
      },
    },
  },
}
