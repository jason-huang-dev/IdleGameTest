# HUD Component Stories

This folder is reserved for Storybook stories. Each HUD component can add a `ComponentName.stories.tsx` here to document states and interactions. Stories should import from `src/game/components/hud/components` to exercise the same public API the HUD uses in production.

Example outline:
```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { HudNavStrip } from "../index";

const meta: Meta<typeof HudNavStrip> = { title: "HUD/HudNavStrip", component: HudNavStrip };
export default meta;

export const SkillsActive: StoryObj<typeof HudNavStrip> = {
  args: { activeModal: "skills", onSelect: () => {} },
};
```
```
