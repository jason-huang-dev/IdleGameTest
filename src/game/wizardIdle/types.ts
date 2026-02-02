import type { Application } from "pixi.js";
import type { SkillKey, SkillProgress } from "./skills";

export type WizardStats = {
  power: number;
  haste: number;   // casts per second
  focus: number;   // crit chance
  arcana: number;  // proc chance placeholder
  fortune: number; // gold multiplier
};

export type WraithState = {
  id: string;
  tier: number;
  hp: number;
  hpMax: number;
  awaitingRespawn: boolean;
  pendingTier: number | null;
  pendingHpMax: number | null;
};

export type WizardIdleState = {
  gold: number;
  stats: WizardStats;
  selectedUpgradeKey: string;
  wraiths: WraithState[];
  skills: Record<SkillKey, SkillProgress>;
  activeSkillKey: SkillKey;
};

export type WizardIdlePixiHandle = {
  app: Application;
  setOnCast: (fn: (() => void) | null) => void;
  castOnce: () => void;
  setState: (state: WizardIdleState) => void;
  destroy: () => void;
};
