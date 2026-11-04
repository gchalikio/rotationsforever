import type { ClassData } from '../../types'

export const priest: ClassData = {
  id: 'priest',
  name: 'Priest',
  color: '#E8E8E8',
  specs: {
    shadow: {
      name: 'Shadow',
      icon: 'spell_shadow_shadowwordpain',
      prePull: [
        'Shadowform',
        'Inner Fire, Power Word: Fortitude',
        'Inner Focus (lasts until used)',
      ],
      single: {
        opener: [
          'Shadow Word: Pain',
          'Devouring Plague',
          'Inner Focus',
          'Mind Blast',
          'Shadow Word: Death',
          'Mind Flay',
        ],
        priority: [
          {
            spell: 'Shadow Word: Pain',
            when: 'not on the target, ≥ 6 s of fight left',
          },
          {
            spell: 'Devouring Plague',
            when: 'not on the target, ≥ 9 s left',
          },
          {
            spell: 'Mind Blast',
            when: 'on cooldown',
          },
          {
            spell: 'Shadow Word: Death',
            when: 'on cooldown',
          },
          {
            spell: 'Mind Flay',
            when: 'filler — let it finish',
          },
        ],
        mechanics: [
          'Shadowform: +10% Shadow damage and Shadow crits deal ×2',
          "Shadow Weaving: every Shadow spell that lands adds +2% (max 5 stacks, 15 s); Mind Flay ticks don't add stacks",
          'Mind Blast: 477–503, 1.5 s cast — about one every 8 s with Improved Mind Blast',
          'Improved Mind Flay: each tick deals ×1.2 the previous — the last tick is ~40% of the channel',
          'Shadow Word: Death: 18 s cooldown, hits you for 10% max HP unless it kills',
          'Shadow Word: Pain 762 over 18 s; Devouring Plague 848 over 24 s',
        ],
        tricks: [
          'Inner Focus on Mind Blast — free, +25% crit, and Shadowform crits are ×2',
          'Never clip Mind Flay early: the last tick is the biggest',
        ],
        avoid: [
          'Power Word: Shield and Vampiric Embrace in your damage rotation',
          'Refreshing DoTs early',
        ],
      },
      aoe: {
        when: '3+ targets: Shadow Word: Pain on each, then single target. Weak AoE.',
        opener: [
          'Power Word: Shield',
          'Vampiric Embrace',
          'Shadow Word: Pain',
          'Shadow Word: Pain',
          'Shadow Word: Pain',
          'Mind Blast',
        ],
        priority: [
          {
            spell: 'Power Word: Shield',
            when: 'when it drops',
          },
          {
            spell: 'Shadow Word: Pain',
            when: 'missing on any mob that lives 9+ s',
          },
          {
            spell: 'Devouring Plague',
            when: 'main target',
          },
          {
            spell: 'Mind Blast',
            when: 'on cooldown',
          },
          {
            spell: 'Shadow Word: Death',
            when: 'execute',
          },
          {
            spell: 'Mind Flay',
            when: 'filler',
          },
        ],
        mechanics: [
          'Devouring Contagion: a target that dies with Devouring Plague spreads it to 2 enemies within 10 yd',
          'Vampiric Embrace: heals the party for 20% of your Shadow damage for 30 s',
          'Shadow Weaving stacks per target',
        ],
        tricks: [
          'Kill the Devouring Plague target first so it spreads',
          'Psychic Scream for space',
        ],
        avoid: ['Trying to heal in Shadowform'],
      },
      dps: {
        estimate: 374,
        low: 318,
        high: 431,
        confidence: 'medium',
        sources: [
          {
            name: 'Mind Flay',
            dps: 131,
          },
          {
            name: 'Mind Blast',
            dps: 88,
          },
          {
            name: 'Shadow Word: Pain',
            dps: 60,
          },
        ],
      },
    },
    discipline: {
      name: 'Discipline',
      icon: 'spell_holy_wordfortitude',
      prePull: [
        'Inner Fire, Power Word: Fortitude',
        'Inner Focus',
        'Keep Power Infusion for the pull (15 s)',
      ],
      single: {
        opener: [
          'Power Infusion',
          'Shadow Word: Pain',
          'Inner Focus',
          'Mind Blast',
          'Holy Fire',
          'Smite',
        ],
        priority: [
          {
            spell: 'Shadow Word: Pain',
            when: 'not on the target, ≥ 6 s left',
          },
          {
            spell: 'Mind Blast',
            when: 'on cooldown',
          },
          {
            spell: 'Starshards',
            when: 'Night Elf, on cooldown',
          },
          {
            spell: 'Holy Fire',
            when: 'its DoT has fallen off',
          },
          {
            spell: 'Smite',
            when: 'filler',
          },
          {
            spell: 'Penance',
            when: 'when moving / no Smite',
          },
          {
            spell: 'Shoot',
            when: 'out of mana',
          },
        ],
        mechanics: [
          'Penance: 3 bolts of 92 + 0.19 × spell power — weak for damage',
          'Twin Disciplines: instants deal +5%',
          'Starshards: 1,800 Arcane over 6 s — the best damage per second you have',
        ],
        tricks: [
          "Inner Focus on Mind Blast or Holy Fire, not on Penance (channels don't get the crit)",
          "Pair Power Infusion with your race's burst ability",
        ],
        avoid: ['Shields and Renew in your damage rotation'],
      },
      aoe: {
        when: '3+ targets: multi-dot. Weak AoE.',
        opener: [
          'Power Word: Shield',
          'Shadow Word: Pain',
          'Shadow Word: Pain',
          'Holy Fire',
          'Penance',
        ],
        priority: [
          {
            spell: 'Power Word: Shield',
            when: 'when it drops',
          },
          {
            spell: 'Shadow Word: Pain',
            when: 'on each mob',
          },
          {
            spell: 'Penance',
            when: 'on cooldown',
          },
          {
            spell: 'Mind Blast',
            when: 'on cooldown',
          },
          {
            spell: 'Holy Fire',
            when: 'kill target',
          },
          {
            spell: 'Psychic Scream',
            when: '3+ in melee',
          },
        ],
        mechanics: [
          'Twin Disciplines: instants +5%',
          'Power in Light: Smite and Penance +10% on targets with your Holy Fire or Shadow Word: Pain',
        ],
        tricks: ["Instants while you're being hit — shield and keep moving"],
        avoid: ['Long casts while taking melee hits'],
      },
      dps: {
        estimate: 234,
        low: 176,
        high: 269,
        confidence: 'low',
        sources: [
          {
            name: 'Smite',
            dps: 63,
          },
          {
            name: 'Mind Blast',
            dps: 62,
          },
          {
            name: 'Holy Fire',
            dps: 51,
          },
        ],
      },
    },
    holy: {
      name: 'Holy',
      icon: 'spell_holy_guardianspirit',
      prePull: ['Inner Fire, Power Word: Fortitude', 'Inner Focus'],
      single: {
        opener: ['Inner Focus', 'Holy Fire', 'Shadow Word: Pain', 'Mind Blast', 'Smite'],
        priority: [
          {
            spell: 'Holy Fire',
            when: 'its DoT has fallen off',
          },
          {
            spell: 'Shadow Word: Pain',
            when: 'not on the target, ≥ 6 s left',
          },
          {
            spell: 'Mind Blast',
            when: 'on cooldown',
          },
          {
            spell: 'Starshards',
            when: 'Night Elf, on cooldown',
          },
          {
            spell: 'Holy Nova',
            when: 'only on a free Searing Light proc',
          },
          {
            spell: 'Smite',
            when: 'filler',
          },
        ],
        mechanics: [
          'Searing Light: +5% Holy damage; each Holy Fire tick has 10% to make your next Holy Nova free',
          "Holy Nova's damage coefficient is only 0.107",
          'Twin Disciplines: instants +5%',
        ],
        tricks: ['Recast Holy Fire every time its DoT ends'],
        avoid: ['Paid Holy Nova spam'],
      },
      aoe: {
        when: '3+ enemies within 10 yd: Holy Nova spam — the best priest AoE.',
        opener: [
          'Power Word: Shield',
          'Holy Fire',
          'Shadow Word: Pain',
          'Holy Nova',
          'Holy Nova',
          'Holy Nova',
        ],
        priority: [
          {
            spell: 'Power Word: Shield',
            when: 'when it drops',
          },
          {
            spell: 'Holy Nova',
            when: '3+ enemies within 10 yd',
          },
          {
            spell: 'Holy Fire',
            when: 'keep it ticking — fuels free Novas',
          },
          {
            spell: 'Renew',
            when: 'every few Novas (or Flash Heal) for Litany of Light',
          },
          {
            spell: 'Psychic Scream',
            when: 'overwhelmed',
          },
        ],
        mechanics: [
          'Holy Nova: 174–200 Holy to every enemy and heals you and your party 288–334 within 10 yd',
          'Searing Light: Holy Fire ticks have 10% for a free Holy Nova; +5% Holy damage',
          'Litany of Light: 10% mana back when your previous heal was a different spell — Nova counts as a heal',
          'Holy Nova causes no threat',
        ],
        tricks: ['Spend free Searing Light Novas first', 'Prayer of Mending on yourself'],
        avoid: ['Novas on fewer than 3 mobs (mana-negative)'],
      },
      dps: {
        estimate: 245,
        low: 184,
        high: 281,
        confidence: 'low',
        sources: [
          {
            name: 'Mind Blast',
            dps: 64,
          },
          {
            name: 'Holy Fire',
            dps: 58,
          },
          {
            name: 'Shadow Word: Pain',
            dps: 51,
          },
        ],
      },
    },
  },
}
