import { ASSETS, WRAITH_IDS } from "../constants";

export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

export type WraithAnim = "idle" | "hurt" | "dying";
export type WizardAnim = "attack" | "idle";

export const WRAITH_POSITIONS: Record<(typeof WRAITH_IDS)[number], { x: number; y: number }> = {
  right_lane: { x: 1500, y: 1040 },
  mid_lane: { x: 1120, y: 1040 },
};

export const WRAITH_SLOTS = WRAITH_IDS.map((id) => ({ id, ...WRAITH_POSITIONS[id] }));

export const TEXTURES_TO_LOAD = [
  ...Object.values(ASSETS.backgroundLayers),
  ...ASSETS.explosionFrames,
  ...ASSETS.wizardAttackFrames,
  ...ASSETS.wizardIdleFrames,
  ...ASSETS.wraithFrames,
  ...ASSETS.wraithHurtFrames,
  ...ASSETS.wraithDyingFrames,
  ...ASSETS.boltFrames,
];
