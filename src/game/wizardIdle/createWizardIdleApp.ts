import * as PIXI from "pixi.js";
import type { WizardIdlePixiHandle } from "./types";
import { TEXTURES_TO_LOAD, STAGE_WIDTH, STAGE_HEIGHT, createWizardIdleView, createWizardIdleController } from "./mvc";

type CreateOptions = {
  onWraithPositionChange?: (positions: Record<string, { x: number; y: number } | null>) => void;
};

export async function createWizardIdleApp(
  container: HTMLDivElement,
  options?: CreateOptions,
): Promise<WizardIdlePixiHandle> {
  const app = new PIXI.Application();
  await app.init({
    width: STAGE_WIDTH,
    height: STAGE_HEIGHT,
    backgroundAlpha: 0,
    antialias: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
  });

  container.appendChild(app.canvas);

  await PIXI.Assets.load(TEXTURES_TO_LOAD);

  const view = createWizardIdleView(app, {
    onWraithPositionChange: options?.onWraithPositionChange ?? undefined,
  });
  const controller = createWizardIdleController({
    container,
    view,
    app,
  });

  const destroy = () => {
    controller.destroy();
    app.destroy(true, { children: true, texture: false, textureSource: false });
  };

  return {
    app,
    setOnCast: controller.setOnCast,
    castOnce: controller.castOnce,
    setState: controller.setState,
    destroy,
  };
}
