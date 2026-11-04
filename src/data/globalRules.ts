export const GLOBAL_RULES: string[] = [
  "Attack from behind whenever you can: targets can't dodge or parry from behind, and Shred, Backstab, Ambush, Ravage and Garrote need it.",
  'Physical damage × (1 − armour ÷ (armour + 5,500)) at 60. Bleeds ignore armour. Sunder Armor, Expose Armor and Faerie Fire stack.',
  "Queue your next spell in the last ~0.4 s of a cast or global cooldown so there's no gap.",
  'Recasting a DoT restarts its tick timer and loses the tick in progress. Refresh after it falls off, not before.',
  "A cast spell's cooldown starts when the cast finishes, not when you press it.",
  "Don't start a long DoT in the last seconds of a fight: if it can't tick out, a direct-damage spell is better.",
]
