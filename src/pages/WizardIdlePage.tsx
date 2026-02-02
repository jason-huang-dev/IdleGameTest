import { useCallback, useMemo, useReducer, useState } from "react";
import { Box } from "@mui/material";
import PixiStage from "../game/components/PixiStage";
import WizardIdleHUD from "../game/components/hud/WizardIdleHUD";
import { BASE_STATE, WRAITH_IDS } from "../game/wizardIdle/constants";
import { awardSkillExp, levelUpSkill, type SkillKey } from "../game/wizardIdle/skills";
import type { WizardIdleState } from "../game/wizardIdle/types";

type Action =
  | { type: "CAST" }
  | { type: "BUY"; key: "power" | "haste" | "focus" | "arcana" | "fortune" }
  | { type: "SELECT"; key: string }
  | { type: "RESPAWN"; id: string }
  | { type: "SELECT_SKILL"; key: SkillKey }
  | { type: "LEVEL_UP_SKILL"; key: SkillKey };

function reducer(state: WizardIdleState, action: Action): WizardIdleState {
  switch (action.type) {
    case "CAST": {
      const targetIndex = WRAITH_IDS.reduce((found, id) => {
        if (found !== -1) return found;
        return state.wraiths.findIndex((w) => w.id === id && !w.awaitingRespawn);
      }, -1);
      if (targetIndex === -1) return state;
      const target = state.wraiths[targetIndex];

      // Compute damage
      const crit = Math.random() < state.stats.focus;
      const base = state.stats.power;
      const dmg = crit ? base * 2 : base;

      let newHp = target.hp - dmg;

      const wraiths = [...state.wraiths];

      if (newHp <= 0) {
        const nextTier = target.tier + 1;
        const nextMax = Math.floor(target.hpMax * 1.18 + 10);
        wraiths[targetIndex] = {
          ...target,
          hp: 0,
          awaitingRespawn: true,
          pendingTier: nextTier,
          pendingHpMax: nextMax,
        };
        const xpGain = Math.max(10, Math.floor(target.hpMax * 0.25) + target.tier * 12);
        const { skills, stats } = awardSkillExp(state.skills, state.activeSkillKey, xpGain, state.stats);
        return {
          ...state,
          stats,
          skills,
          wraiths,
        };
      }

      wraiths[targetIndex] = {
        ...target,
        hp: newHp,
      };

      return {
        ...state,
        wraiths,
      };
    }

    case "BUY": {
      // Simple costs (you will tune these)
      const cost =
        action.key === "power" ? 10 :
        action.key === "haste" ? 15 :
        action.key === "focus" ? 25 :
        action.key === "arcana" ? 30 :
        20;

      if (state.gold < cost) return state;

      const stats = { ...state.stats };
      if (action.key === "power") stats.power += 1;
      if (action.key === "haste") stats.haste = Math.min(10, +(stats.haste + 0.1).toFixed(2));
      if (action.key === "focus") stats.focus = Math.min(0.75, +(stats.focus + 0.01).toFixed(3));
      if (action.key === "arcana") stats.arcana = Math.min(0.75, +(stats.arcana + 0.01).toFixed(3));
      if (action.key === "fortune") stats.fortune = Math.min(5, +(stats.fortune + 0.05).toFixed(2));

      return { ...state, gold: state.gold - cost, stats, selectedUpgradeKey: action.key };
    }

    case "SELECT":
      return { ...state, selectedUpgradeKey: action.key };

    case "RESPAWN": {
      const wraiths = state.wraiths.map((w) => {
        if (w.id !== action.id || !w.awaitingRespawn) return w;
        const tier = w.pendingTier ?? w.tier + 1;
        const hpMax = w.pendingHpMax ?? Math.floor(w.hpMax * 1.18 + 10);
        return {
          ...w,
          tier,
          hpMax,
          hp: hpMax,
          awaitingRespawn: false,
          pendingTier: null,
          pendingHpMax: null,
        };
      });

      return {
        ...state,
        wraiths,
      };
    }

    case "SELECT_SKILL":
      return { ...state, activeSkillKey: action.key };

    case "LEVEL_UP_SKILL": {
      const result = levelUpSkill(state.skills, action.key, state.stats);
      if (!result.leveled) return state;
      return {
        ...state,
        skills: result.skills,
        stats: result.stats,
      };
    }

    default:
      return state;
  }
}

export default function WizardIdlePage() {
  const [state, dispatch] = useReducer(reducer, BASE_STATE);
  const [wraithPositions, setWraithPositions] = useState<Record<string, { x: number; y: number } | null>>({});

  const onCast = useCallback(() => dispatch({ type: "CAST" }), []);
  const onRespawn = useCallback((id: string) => dispatch({ type: "RESPAWN", id }), []);
  const onSelectSkill = useCallback((key: SkillKey) => dispatch({ type: "SELECT_SKILL", key }), []);
  const onLevelSkill = useCallback((key: SkillKey) => dispatch({ type: "LEVEL_UP_SKILL", key }), []);

  // Casts/sec comes from haste
  const castRate = useMemo(() => {
    const hasTarget = WRAITH_IDS.some((id) => state.wraiths.some((w) => w.id === id && !w.awaitingRespawn));
    return hasTarget ? state.stats.haste : 0;
  }, [state.wraiths, state.stats.haste]);

  return (
    <Box sx={{ width: "100vw", height: "100vh", position: "relative", overflow: "hidden" }}>
      {/* Pixi Scene */}
      <Box sx={{ position: "absolute", inset: 0 }}>
        <PixiStage
          state={state}
          onCast={onCast}
          castRate={castRate}
          onWraithPositionChange={setWraithPositions}
        />
      </Box>

      {/* MUI HUD */}
      <WizardIdleHUD
        state={state}
        onRespawn={onRespawn}
        wraithPositions={wraithPositions}
        onSelectSkill={onSelectSkill}
        onLevelSkill={onLevelSkill}
      />
    </Box>
  );
}
