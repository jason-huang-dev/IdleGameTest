export type HudNavKey = "skills" | "quests" | "upgrades" | "magic";

export type HudNavButtonConfig = {
  key: HudNavKey;
  icon: string;
  label: string;
};

export type ModalKey = HudNavKey | null;
