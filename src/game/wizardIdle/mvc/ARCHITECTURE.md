# Wizard Idle MVC Architecture

```
model  ->  controller  ->  view  ->  HUD
```

- **wizardIdle.model** exposes rendering constants (stage width/height, texture manifests, animation metadata).
- **wizardIdle.view** owns the PIXI display list, sprites, and emits events such as wraith positions.
- **wizardIdle.controller** orchestrates gameplay state changes, wires view events, and exposes hooks (e.g., `setOnCast`, `setState`, `onResize`).
- **HUD** (`src/game/components/hud`) listens to controller/view emissions (gold, wraith positions) via the HUD model/controller hooks. The HUD keeps presentation concerns separate from the gameplay controller logic.

When adding new gameplay behavior, update the model or controller inside this folder. When adding UI on top of existing data, make the change in the HUD module instead.
