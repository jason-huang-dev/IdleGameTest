import type { WizardStats } from "./types";

export type SkillDefinition = {
  key: SkillKey;
  icon: string;
  title: string;
  description: string;
  effect: string;
  flavor: string;
  baseXp: number;
  growth: number;
};

export type SkillKey =
  | "arcane_focus"
  | "spell_power"
  | "cast_speed"
  | "arcane_precision"
  | "life_channeling"
  | "arcane_attunement";

export type SkillProgress = {
  key: SkillKey;
  level: number;
  exp: number;
};

export const SKILL_DEFINITIONS: SkillDefinition[] = [
  {
    key: "arcane_focus",
    icon: "🧠",
    title: "Arcane Focus",
    description: "Channel heightened clarity to steady spellcraft.",
    effect: "+1% crit chance per level.",
    flavor: "“A focused mind learns faster from every spell cast.”",
    baseXp: 60,
    growth: 1.2,
  },
  {
    key: "spell_power",
    icon: "💪",
    title: "Spell Power",
    description: "Infuse bolts with raw destructive force.",
    effect: "+2 damage per level.",
    flavor: "“Power determines how hard magic strikes.”",
    baseXp: 70,
    growth: 1.18,
  },
  {
    key: "cast_speed",
    icon: "⚡",
    title: "Cast Speed",
    description: "Accelerate incantations to unleash more bolts.",
    effect: "+0.1 casts/sec per level.",
    flavor: "“Faster incantations overwhelm your enemies.”",
    baseXp: 80,
    growth: 1.22,
  },
  {
    key: "arcane_precision",
    icon: "🎯",
    title: "Arcane Precision",
    description: "Hone weak-point targeting for deadly crits.",
    effect: "+2% crit chance per level.",
    flavor: "“Precision turns magic into devastation.”",
    baseXp: 90,
    growth: 1.25,
  },
  {
    key: "life_channeling",
    icon: "❤️",
    title: "Life Channeling",
    description: "Convert vitality into spectral bolts.",
    effect: "+0.03 arcana chance per level.",
    flavor: "“Your vitality manifests as living magic.”",
    baseXp: 100,
    growth: 1.3,
  },
  {
    key: "arcane_attunement",
    icon: "🔮",
    title: "Arcane Attunement",
    description: "Deepen attunement to latent arcana currents.",
    effect: "+0.05 arcana chance per level.",
    flavor: "“Attunement determines how deeply magic answers your call.”",
    baseXp: 120,
    growth: 1.35,
  },
];

const SKILL_LOOKUP: Record<SkillKey, SkillDefinition> = SKILL_DEFINITIONS.reduce((acc, def) => {
  acc[def.key] = def;
  return acc;
}, {} as Record<SkillKey, SkillDefinition>);

export function getSkillDefinition(key: SkillKey) {
  return SKILL_LOOKUP[key];
}

export function createInitialSkillState(): Record<SkillKey, SkillProgress> {
  return SKILL_DEFINITIONS.reduce((acc, def) => {
    acc[def.key] = { key: def.key, level: 1, exp: 0 };
    return acc;
  }, {} as Record<SkillKey, SkillProgress>);
}

export function getXpForNextLevel(def: SkillDefinition, level: number) {
  const scaled = def.baseXp * Math.pow(level, def.growth);
  return Math.max(20, Math.floor(scaled));
}

function applySkillLevelGain(stats: WizardStats, def: SkillDefinition, levelsGained: number): WizardStats {
  const next = { ...stats };
  const levels = Math.max(1, levelsGained);
  switch (def.key) {
    case "arcane_focus":
      next.focus = Math.min(0.9, +(next.focus + 0.01 * levels).toFixed(3));
      break;
    case "spell_power":
      next.power += 2 * levels;
      break;
    case "cast_speed":
      next.haste = Math.min(12, +(next.haste + 0.1 * levels).toFixed(2));
      break;
    case "arcane_precision":
      next.focus = Math.min(0.9, +(next.focus + 0.02 * levels).toFixed(3));
      break;
    case "life_channeling":
      next.arcana = Math.min(1, +(next.arcana + 0.03 * levels).toFixed(3));
      break;
    case "arcane_attunement":
      next.arcana = Math.min(1, +(next.arcana + 0.05 * levels).toFixed(3));
      break;
    default:
      break;
  }
  return next;
}

export function awardSkillExp(
  skills: Record<SkillKey, SkillProgress>,
  activeKey: SkillKey,
  expGain: number,
  stats: WizardStats,
) {
  const def = getSkillDefinition(activeKey);
  const current = skills[activeKey];
  if (!def || !current || expGain <= 0) {
    return { skills, stats };
  }

  const updatedSkills = {
    ...skills,
    [activeKey]: {
      ...current,
      exp: current.exp + expGain,
    },
  };

  return { skills: updatedSkills, stats };
}

export function levelUpSkill(
  skills: Record<SkillKey, SkillProgress>,
  key: SkillKey,
  stats: WizardStats,
) {
  const def = getSkillDefinition(key);
  const current = skills[key];
  if (!def || !current) {
    return { skills, stats, leveled: false };
  }

  const xpCost = getXpForNextLevel(def, current.level);
  if (current.exp < xpCost) {
    return { skills, stats, leveled: false };
  }

  const updatedSkills = {
    ...skills,
    [key]: {
      ...current,
      level: current.level + 1,
      exp: current.exp - xpCost,
    },
  };

  const updatedStats = applySkillLevelGain(stats, def, 1);

  return { skills: updatedSkills, stats: updatedStats, leveled: true };
}
