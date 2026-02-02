import type { WizardIdleState } from "../../../wizardIdle/types";

export type HudModel = {
  highestTier: number;
};

export function createHudModel(state: WizardIdleState): HudModel {
  const highestTier = state.wraiths.reduce((max, w) => Math.max(max, w.tier), 1);

  return { highestTier };
}
