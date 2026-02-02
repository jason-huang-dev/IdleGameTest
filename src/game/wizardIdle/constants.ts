import type { WizardIdleState, WraithState } from "./types";
import { SKILL_DEFINITIONS, createInitialSkillState } from "./skills";

export const WRAITH_IDS = ["mid_lane", "right_lane"] as const;

const createWraith = (id: WraithState["id"], tier = 1, hpMax = 50): WraithState => ({
  id,
  tier,
  hp: hpMax,
  hpMax,
  awaitingRespawn: false,
  pendingTier: null,
  pendingHpMax: null,
});

export const BASE_STATE: WizardIdleState = {
  gold: 0,
  stats: {
    power: 5,
    haste: 1,     // 1 cast/sec
    focus: 0.05,  // 5% crit
    arcana: 0.0,
    fortune: 1.0,
  },
  selectedUpgradeKey: "power",
  wraiths: WRAITH_IDS.map((id) => createWraith(id)),
  skills: createInitialSkillState(),
  activeSkillKey: SKILL_DEFINITIONS[0].key,
};

export const ASSETS = {
  backgroundLayers: {
    sky: "/backgrounds/PNG/Cartoon_Forest_BG_02/Layers/Sky.png",
    bgDecor: "/backgrounds/PNG/Cartoon_Forest_BG_02/Layers/BG_Decor.png",
    middleDecor: "/backgrounds/PNG/Cartoon_Forest_BG_02/Layers/Middle_Decor.png",
    foreground: "/backgrounds/PNG/Cartoon_Forest_BG_02/Layers/Foreground.png",
    ground: "/backgrounds/PNG/Cartoon_Forest_BG_02/Layers/Ground.png",
  },
  explosionFrames: [
    "/effects/PNG/Explosion_1/Explosion_1.png",
    "/effects/PNG/Explosion_1/Explosion_2.png",
    "/effects/PNG/Explosion_1/Explosion_3.png",
    "/effects/PNG/Explosion_1/Explosion_4.png",
    "/effects/PNG/Explosion_1/Explosion_5.png",
    "/effects/PNG/Explosion_1/Explosion_6.png",
    "/effects/PNG/Explosion_1/Explosion_7.png",
    "/effects/PNG/Explosion_1/Explosion_8.png",
    "/effects/PNG/Explosion_1/Explosion_9.png",
    "/effects/PNG/Explosion_1/Explosion_10.png",
  ],
  wizardAttackFrames: [
    "/wizards/PNG/wizard_fire/5_ATTACK_000.png",
    "/wizards/PNG/wizard_fire/5_ATTACK_002.png",
    "/wizards/PNG/wizard_fire/5_ATTACK_004.png",
    "/wizards/PNG/wizard_fire/5_ATTACK_005.png",
    "/wizards/PNG/wizard_fire/5_ATTACK_006.png",
  ],
  wizardIdleFrames: [
    "/wizards/PNG/wizard_fire/1_IDLE_000.png",
    "/wizards/PNG/wizard_fire/1_IDLE_001.png",
    "/wizards/PNG/wizard_fire/1_IDLE_002.png",
    "/wizards/PNG/wizard_fire/1_IDLE_003.png",
    "/wizards/PNG/wizard_fire/1_IDLE_004.png",
  ],
  wraithFrames: [
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_000.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_001.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_002.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_003.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_004.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_005.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_006.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_007.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_008.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_009.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_010.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Idle/Wraith_01_Idle_011.png",
  ],
  wraithHurtFrames: [
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_000.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_001.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_002.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_003.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_004.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_005.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_006.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_007.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_008.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_009.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_010.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Hurt/Wraith_01_Hurt_011.png",
  ],
  wraithDyingFrames: [
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_000.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_001.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_002.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_003.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_004.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_005.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_006.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_007.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_008.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_009.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_010.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_011.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_012.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_013.png",
    "/wraiths/PNG/Wraith_01/PNG Sequences/Dying/Wraith_01_Dying_014.png",
  ],
  boltFrames: [
    "/spells/Fire Spell/PNG/Fire Spell_Frame_01.png",
    "/spells/Fire Spell/PNG/Fire Spell_Frame_02.png",
    "/spells/Fire Spell/PNG/Fire Spell_Frame_03.png",
    "/spells/Fire Spell/PNG/Fire Spell_Frame_04.png",
    "/spells/Fire Spell/PNG/Fire Spell_Frame_05.png",
    "/spells/Fire Spell/PNG/Fire Spell_Frame_06.png",
    "/spells/Fire Spell/PNG/Fire Spell_Frame_07.png",
    "/spells/Fire Spell/PNG/Fire Spell_Frame_08.png",
  ],
  ui: {
    panel: "/assets/wizard_idle/ui/panel.png",
    button: "/assets/wizard_idle/ui/button.png",
    barFill: "/assets/wizard_idle/ui/bar_fill_sample.png",
    icons: {
      power: "/assets/wizard_idle/ui/icons/icon_power.png",
      haste: "/assets/wizard_idle/ui/icons/icon_haste.png",
      focus: "/assets/wizard_idle/ui/icons/icon_focus.png",
      arcana: "/assets/wizard_idle/ui/icons/icon_arcana.png",
      fortune: "/assets/wizard_idle/ui/icons/icon_fortune.png",
    },
  },
} as const;

export const UPGRADE_INFO = {
  power: {
    name: "Power",
    description: "Increases damage dealt per cast by +1.",
  },
  haste: {
    name: "Haste",
    description: "Speeds up casting cadence by +0.1 casts/sec up to 10/sec.",
  },
  focus: {
    name: "Focus",
    description: "Adds +1% critical strike chance (doubles damage on hit).",
  },
  arcana: {
    name: "Arcana",
    description: "Chance to trigger arcane effects in future systems.",
  },
  fortune: {
    name: "Fortune",
    description: "Boosts gold gained per cast by +5% per rank.",
  },
} as const;
