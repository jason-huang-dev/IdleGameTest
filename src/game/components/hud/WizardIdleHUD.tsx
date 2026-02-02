import { Box } from "@mui/material";
import type { WizardIdleState } from "../../wizardIdle/types";
import type { SkillKey } from "../../wizardIdle/skills";
import { useHudController, createHudModel } from "./mvc";
import { EnchantedShell, GoldBadge, HudNavStrip, MenuSurface, WraithHealthOverlay } from "./components";

type Props = {
  state: WizardIdleState;
  onRespawn: (id: string) => void;
  wraithPositions: Record<string, { x: number; y: number } | null>;
  onSelectSkill: (key: SkillKey) => void;
  onLevelSkill: (key: SkillKey) => void;
};

const goldFormatter = new Intl.NumberFormat("en-US");

export default function WizardIdleHUD({ state, onRespawn, wraithPositions, onSelectSkill, onLevelSkill }: Props) {
  const controller = useHudController();
  const { highestTier } = createHudModel(state);
  const {
    activeModal,
    modalRef,
    toggleModal,
    selectedQuestKey,
    handleSelectQuest,
    questState,
    activeQuestKey,
    handleActivateQuest,
  } = controller;
  const goldDisplay = goldFormatter.format(state.gold);

  return (
    <>
      <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <Box sx={{ position: "absolute", inset: 0 }}>
          <GoldBadge goldDisplay={goldDisplay} />
          <Box
            sx={{
              position: "absolute",
              top: { xs: 12, md: 24 },
              width: "100%",
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <Box sx={{ position: "relative", pointerEvents: "auto" }}>
              <EnchantedShell>
                <HudNavStrip activeModal={activeModal} onSelect={toggleModal} />
                <MenuSurface
                  activeModal={activeModal}
                  modalRef={modalRef}
                  highestTier={highestTier}
                  skills={state.skills}
                  activeSkillKey={state.activeSkillKey}
                  onSelectSkill={onSelectSkill}
                  onLevelSkill={onLevelSkill}
                  selectedQuestKey={selectedQuestKey}
                  onSelectQuest={handleSelectQuest}
                  currentGold={state.gold}
                  questState={questState}
                  activeQuestKey={activeQuestKey}
                  onActivateQuest={handleActivateQuest}
                />
              </EnchantedShell>
            </Box>
          </Box>
        </Box>
      </Box>

      <WraithHealthOverlay wraiths={state.wraiths} wraithPositions={wraithPositions} onRespawn={onRespawn} />
    </>
  );
}
