import type { SkillKey, SkillProgress } from "../../../wizardIdle/skills";

export const QUEST_KEYS = ["atomic_basics", "stoichiometry", "stereochemistry"] as const;
export type QuestKey = (typeof QUEST_KEYS)[number];

export type UnlockCondition =
  | { type: "skill"; skill: SkillKey; level: number }
  | { type: "quest"; quest: QuestKey; level: number };

export type QuestDefinition = {
  key: QuestKey;
  name: string;
  topic: string;
  description: string;
  flavor: string;
  durationSec: number;
  goldRequirement: number;
  unlock: UnlockCondition;
};

export const QUEST_DEFINITIONS: readonly QuestDefinition[] = [
  {
    key: "atomic_basics",
    name: "Atomic Basics",
    topic: "Elemental foundations",
    description: "Stabilize proton chains and electron shells for disciplined casting.",
    flavor: "The wizard relearns science to better sculpt mana.",
    durationSec: 90,
    goldRequirement: 250,
    unlock: { type: "skill", skill: "arcane_focus", level: 5 },
  },
  {
    key: "stoichiometry",
    name: "Stoichiometry Drills",
    topic: "Reaction balancing",
    description: "Model perfect reagent ratios to conserve spell energy.",
    flavor: "Alchemy obeys math – so should your spells.",
    durationSec: 120,
    goldRequirement: 600,
    unlock: { type: "quest", quest: "atomic_basics", level: 1 },
  },
  {
    key: "stereochemistry",
    name: "Stereochemistry Focus",
    topic: "Spatial spell geometry",
    description: "Practice 3D spellforms to weave crit-stacked hexes.",
    flavor: "Orientation decides whether magic fizzles or detonates.",
    durationSec: 150,
    goldRequirement: 1000,
    unlock: { type: "quest", quest: "stoichiometry", level: 1 },
  },
];

export const DEFAULT_QUEST_KEY: QuestKey = QUEST_KEYS[0];

export type QuestRuntimeState = {
  level: number;
  elapsed: number;
  isActive: boolean;
};

export type QuestState = Record<QuestKey, QuestRuntimeState>;

export const createInitialQuestState = (): QuestState => {
  return QUEST_KEYS.reduce((acc, key) => {
    acc[key] = { level: 0, elapsed: 0, isActive: false };
    return acc;
  }, {} as QuestState);
};

export const QUEST_DEFINITION_MAP: Record<QuestKey, QuestDefinition> = QUEST_DEFINITIONS.reduce((acc, def) => {
  acc[def.key] = def;
  return acc;
}, {} as Record<QuestKey, QuestDefinition>);

const SKILL_LABELS: Partial<Record<SkillKey, string>> = {
  arcane_focus: "Arcane Focus",
  spell_power: "Spell Power",
  cast_speed: "Cast Speed",
  arcane_precision: "Arcane Precision",
  life_channeling: "Life Channeling",
  arcane_attunement: "Arcane Attunement",
};

export const formatSkillName = (key: SkillKey) => SKILL_LABELS[key] ?? key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

export const getUnlockDescription = (unlock: UnlockCondition): string => {
  if (unlock.type === "skill") {
    return `${formatSkillName(unlock.skill)} Lv. ${unlock.level}`;
  }
  const questName = QUEST_DEFINITION_MAP[unlock.quest].name;
  return `${questName} Lv. ${unlock.level}`;
};

export const checkQuestUnlocked = (
  definition: QuestDefinition,
  questState: QuestState,
  skills: Record<SkillKey, SkillProgress>,
): boolean => {
  const unlock = definition.unlock;
  if (unlock.type === "skill") {
    const level = skills[unlock.skill]?.level ?? 0;
    return level >= unlock.level;
  }
  const questLevel = questState[unlock.quest]?.level ?? 0;
  return questLevel >= unlock.level;
};

export const getQuestGoldTarget = (definition: QuestDefinition, runtime: QuestRuntimeState): number => {
  const nextLevel = runtime.level + 1;
  return definition.goldRequirement * nextLevel;
};
