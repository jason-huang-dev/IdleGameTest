import * as PIXI from "pixi.js";
import { ASSETS } from "../constants";
import { STAGE_HEIGHT, STAGE_WIDTH, WRAITH_SLOTS, type WraithAnim, type WizardAnim } from "./wizardIdle.model";

export type WraithVisual = {
  sprite: PIXI.AnimatedSprite;
  currentAnim: WraithAnim;
};

export type WizardIdleViewOptions = {
  onWraithPositionChange?: (positions: Record<string, { x: number; y: number }>) => void;
};

export type WizardIdleView = {
  wizard: PIXI.AnimatedSprite;
  wizardAnimations: Record<WizardAnim, PIXI.Texture[]>;
  wraithVisuals: Map<string, WraithVisual>;
  wraithAnimations: Record<WraithAnim, PIXI.Texture[]>;
  boltFrames: PIXI.Texture[];
  explosionFrames: PIXI.Texture[];
  emitWraithPositions: () => void;
};

export function createWizardIdleView(app: PIXI.Application, options?: WizardIdleViewOptions): WizardIdleView {
  const stage = app.stage;
  stage.sortableChildren = true;

  const createLayerSprite = (path: string, zIndex: number, opts?: { alignBottom?: boolean }) => {
    const sprite = new PIXI.Sprite(PIXI.Texture.from(path));
    sprite.x = 0;
    sprite.width = STAGE_WIDTH;
    sprite.height = STAGE_HEIGHT;
    sprite.y = opts?.alignBottom ? STAGE_HEIGHT - sprite.height : 0;
    sprite.zIndex = zIndex;
    stage.addChild(sprite);
    return sprite;
  };

  createLayerSprite(ASSETS.backgroundLayers.sky, 0);
  createLayerSprite(ASSETS.backgroundLayers.bgDecor, 1);
  createLayerSprite(ASSETS.backgroundLayers.middleDecor, 2);
  createLayerSprite(ASSETS.backgroundLayers.foreground, 3);

  const wizardAttackFrames = ASSETS.wizardAttackFrames.map((path) => PIXI.Texture.from(path));
  const wizardIdleFrames = ASSETS.wizardIdleFrames.map((path) => PIXI.Texture.from(path));
  const wizard = new PIXI.AnimatedSprite(wizardAttackFrames);
  wizard.anchor.set(0.5, 1);
  wizard.x = 260;
  wizard.y = 1040;
  wizard.zIndex = 4;
  wizard.scale.set(0.75);
  wizard.animationSpeed = 0.12;
  wizard.play();
  stage.addChild(wizard);

  const wraithIdleFrames = ASSETS.wraithFrames.map((path) => PIXI.Texture.from(path));
  const wraithHurtFrames = ASSETS.wraithHurtFrames.map((path) => PIXI.Texture.from(path));
  const wraithDyingFrames = ASSETS.wraithDyingFrames.map((path) => PIXI.Texture.from(path));
  const wraithVisuals = new Map<string, WraithVisual>();

  WRAITH_SLOTS.forEach((slot, index) => {
    const sprite = new PIXI.AnimatedSprite(wraithIdleFrames);
    sprite.anchor.set(0.5, 1);
    sprite.position.set(slot.x, slot.y);
    sprite.zIndex = 5 + index;
    sprite.scale.set(-1, 1);
    sprite.animationSpeed = 0.12;
    sprite.loop = true;
    sprite.play();
    stage.addChild(sprite);
    wraithVisuals.set(slot.id, {
      sprite,
      currentAnim: "idle",
    });
  });

  const emitWraithPositions = () => {
    if (!options?.onWraithPositionChange) return;
    const width = app.renderer.width || 1;
    const height = app.renderer.height || 1;
    const payload: Record<string, { x: number; y: number }> = {};
    wraithVisuals.forEach((visual, id) => {
      const global = visual.sprite.getGlobalPosition(new PIXI.Point());
      payload[id] = {
        x: global.x / width,
        y: global.y / height,
      };
    });
    options.onWraithPositionChange(payload);
  };

  createLayerSprite(ASSETS.backgroundLayers.ground, 6, { alignBottom: true });

  const wizardAnimations: Record<WizardAnim, PIXI.Texture[]> = {
    attack: wizardAttackFrames,
    idle: wizardIdleFrames,
  };
  const wraithAnimations: Record<WraithAnim, PIXI.Texture[]> = {
    idle: wraithIdleFrames,
    hurt: wraithHurtFrames,
    dying: wraithDyingFrames,
  };

  const boltFrames = ASSETS.boltFrames.map((path) => PIXI.Texture.from(path));
  const explosionFrames = ASSETS.explosionFrames.map((path) => PIXI.Texture.from(path));

  return {
    wizard,
    wizardAnimations,
    wraithVisuals,
    wraithAnimations,
    boltFrames,
    explosionFrames,
    emitWraithPositions,
  };
}
