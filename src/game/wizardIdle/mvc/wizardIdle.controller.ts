import * as PIXI from "pixi.js";
import { WRAITH_IDS } from "../constants";
import type { WizardIdleState } from "../types";
import type { WizardIdleView, WraithVisual } from "./wizardIdle.view";
import { STAGE_HEIGHT, STAGE_WIDTH, type WraithAnim } from "./wizardIdle.model";

type ControllerOptions = {
  container: HTMLDivElement;
  view: WizardIdleView;
  app: PIXI.Application;
};

export function createWizardIdleController({ container, view, app }: ControllerOptions) {
  let lastState: WizardIdleState | null = null;
  let onCast: (() => void) | null = null;

  const setOnCast = (fn: (() => void) | null) => {
    onCast = fn;
  };

  const findTargetVisual = () => {
    if (!lastState) return null;
    let targetState: WizardIdleState["wraiths"][number] | null = null;
    for (const id of WRAITH_IDS) {
      const candidate = lastState.wraiths.find((w) => w.id === id && !w.awaitingRespawn);
      if (candidate) {
        targetState = candidate;
        break;
      }
    }
    if (!targetState) return null;
    const visual = view.wraithVisuals.get(targetState.id);
    if (!visual || !visual.sprite.visible) return null;
    return { targetState, visual };
  };

  const castOnce = () => {
    const target = findTargetVisual();
    if (!target) return;
    onCast?.();

    const bolt = new PIXI.AnimatedSprite(view.boltFrames);
    bolt.anchor.set(0.5);
    bolt.x = view.wizard.x + 80;
    bolt.y = view.wizard.y - 200;
    bolt.zIndex = 3;
    bolt.scale.set(-0.5, 0.5);
    bolt.animationSpeed = 0.35;
    bolt.loop = true;
    bolt.play();
    app.stage.addChild(bolt);

    const targetSprite = target.visual.sprite;
    const targetX = targetSprite.x - 40;
    const targetY = targetSprite.y - 140;
    const speed = 1400;
    let done = false;

    const tick = (ticker: PIXI.Ticker) => {
      if (done) return;
      const dt = ticker.deltaMS / 1000;
      const dx = targetX - bolt.x;
      const dy = targetY - bolt.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < speed * dt) {
        bolt.position.set(targetX, targetY);
        done = true;
        app.stage.removeChild(bolt);
        bolt.stop();
        bolt.destroy();

        const explosion = new PIXI.AnimatedSprite(view.explosionFrames);
        explosion.anchor.set(0.5);
        explosion.position.set(targetX, targetY);
        explosion.zIndex = 6;
        explosion.animationSpeed = 0.3;
        explosion.loop = false;
        explosion.onComplete = () => {
          app.stage.removeChild(explosion);
          explosion.destroy();
        };
        app.stage.addChild(explosion);
        explosion.play();
        app.ticker.remove(tick);
        return;
      }

      bolt.x += (dx / dist) * speed * dt;
      bolt.y += (dy / dist) * speed * dt;
    };

    app.ticker.add(tick);
  };

  let shimmerTime = 0;
  const shimmerTick = (ticker: PIXI.Ticker) => {
    shimmerTime += ticker.deltaMS / 1000;
    view.wizard.alpha = 0.9 + 0.1 * Math.sin(shimmerTime * 2);
    view.emitWraithPositions();
  };
  app.ticker.add(shimmerTick);

  const playWizardAnimation = (() => {
    let current: "attack" | "idle" = "attack";
    return (anim: "attack" | "idle") => {
      if (current === anim) return;
      current = anim;
      view.wizard.textures = view.wizardAnimations[anim];
      view.wizard.loop = true;
      view.wizard.animationSpeed = anim === "attack" ? 0.12 : 0.1;
      view.wizard.gotoAndPlay(0);
    };
  })();

  const playWraithAnimation = (
    visual: WraithVisual,
    anim: WraithAnim,
    options?: { returnToIdle?: boolean; hideOnComplete?: boolean },
  ) => {
    if (visual.currentAnim === anim && anim !== "hurt") {
      return;
    }
    visual.currentAnim = anim;
    const sprite = visual.sprite;
    sprite.textures = view.wraithAnimations[anim];
    sprite.loop = anim === "idle";
    sprite.animationSpeed = anim === "idle" ? 0.12 : anim === "hurt" ? 0.25 : 0.2;
    sprite.gotoAndPlay(0);
    if (sprite.loop) {
      sprite.onComplete = undefined;
    } else {
      const { returnToIdle = true, hideOnComplete = false } = options ?? {};
      sprite.onComplete = () => {
        sprite.onComplete = undefined;
        if (hideOnComplete) {
          sprite.visible = false;
        }
        if (returnToIdle) {
          playWraithAnimation(visual, "idle");
        }
      };
    }
  };

  const syncWraithVisual = (
    current: WizardIdleState["wraiths"][number],
    previous: WizardIdleState["wraiths"][number] | undefined,
    visual: WraithVisual,
  ) => {
    if (!previous) {
      visual.sprite.visible = !current.awaitingRespawn;
      if (!current.awaitingRespawn) {
        playWraithAnimation(visual, "idle");
      }
      return;
    }

    if (current.awaitingRespawn && !previous.awaitingRespawn) {
      visual.sprite.visible = true;
      playWraithAnimation(visual, "dying", { returnToIdle: false, hideOnComplete: true });
    } else if (!current.awaitingRespawn && previous.awaitingRespawn) {
      visual.sprite.visible = true;
      playWraithAnimation(visual, "idle");
    } else if (!current.awaitingRespawn && !previous.awaitingRespawn && current.hp < previous.hp) {
      playWraithAnimation(visual, "hurt");
    }
  };

  const setState = (state: WizardIdleState) => {
    const prevEntries = lastState ? lastState.wraiths.map((w) => [w.id, w] as const) : [];
    const prevMap = new Map<string, WizardIdleState["wraiths"][number]>(prevEntries);
    const hasTargets = state.wraiths.some((w) => !w.awaitingRespawn);
    playWizardAnimation(hasTargets ? "attack" : "idle");

    state.wraiths.forEach((w) => {
      const visual = view.wraithVisuals.get(w.id);
      if (!visual) return;
      const previous = prevMap.get(w.id);
      syncWraithVisual(w, previous, visual);
    });

    lastState = state;
    view.emitWraithPositions();
  };

  const onResize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    const scale = Math.min(w / STAGE_WIDTH, h / STAGE_HEIGHT);

    app.stage.scale.set(scale);
    app.stage.x = (w - STAGE_WIDTH * scale) / 2;
    app.stage.y = (h - STAGE_HEIGHT * scale) / 2;

    app.renderer.resize(w, h);
    view.emitWraithPositions();
  };

  window.addEventListener("resize", onResize);
  onResize();

  const destroy = () => {
    window.removeEventListener("resize", onResize);
    app.ticker.remove(shimmerTick);
  };

  return { castOnce, setState, setOnCast, destroy };
}
