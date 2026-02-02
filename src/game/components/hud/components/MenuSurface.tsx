import { Box } from "@mui/material";
import type { RefObject } from "react";
import type { ModalKey } from "../types";
import type { SkillKey } from "../../wizardIdle/skills";
import type { SkillProgress } from "../../wizardIdle/skills";
import type { QuestKey, QuestState } from "../panels/quests.config";
import { SkillsMenu } from "../panels/SkillsMenu";
import { QuestsMenu } from "../panels/QuestsMenu";
import { UpgradesMenu } from "../panels/UpgradesMenu";
import { MagicMenu } from "../panels/MagicMenu";
import { menuSurfaceInnerSx, menuSurfaceWrapperSx } from "./MenuSurface.styles";

export type MenuSurfaceProps = {
  activeModal: ModalKey;
  modalRef: RefObject<HTMLDivElement | null>;
  highestTier: number;
  skills: Record<SkillKey, SkillProgress>;
  activeSkillKey: SkillKey;
  onSelectSkill: (key: SkillKey) => void;
  onLevelSkill: (key: SkillKey) => void;
  selectedQuestKey: QuestKey;
  onSelectQuest: (key: QuestKey) => void;
  currentGold: number;
  questState: QuestState;
  activeQuestKey: QuestKey | null;
  onActivateQuest: (key: QuestKey) => void;
};

export function MenuSurface({
  activeModal,
  modalRef,
  highestTier,
  skills,
  activeSkillKey,
  onSelectSkill,
  onLevelSkill,
  selectedQuestKey,
  onSelectQuest,
  currentGold,
  questState,
  activeQuestKey,
  onActivateQuest,
}: MenuSurfaceProps) {
  if (!activeModal) return null;

  return (
    <Box sx={menuSurfaceWrapperSx}>
      <Box ref={modalRef} sx={menuSurfaceInnerSx}>
        {activeModal === "skills" && (
          <SkillsMenu
            skills={skills}
            activeSkillKey={activeSkillKey}
            onSelectSkill={onSelectSkill}
            onLevelUp={onLevelSkill}
          />
        )}
        {activeModal === "quests" && (
          <QuestsMenu
            selectedQuestKey={selectedQuestKey}
            onSelectQuest={onSelectQuest}
            currentTier={highestTier}
            currentGold={currentGold}
            skills={skills}
            questState={questState}
            onActivateQuest={onActivateQuest}
            activeQuestKey={activeQuestKey}
          />
        )}
        {activeModal === "upgrades" && <UpgradesMenu />}
        {activeModal === "magic" && <MagicMenu />}
      </Box>
    </Box>
  );
}
