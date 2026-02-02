# HUD Panels

Feature-specific menu panels live here (skills, quests, upgrades, magic, etc.). Each panel focuses on rendering data that is supplied via props from the HUD MVC layer.

Guidelines:
- Keep panels stateless whenever possible and rely on props for data + callbacks.
- Share layout helpers via `MenuLayout.tsx`.
- If a panel needs unique assets or helpers, colocate them in this folder with clear naming (e.g., `SkillsMenu.tsx`, `SkillsMenu.helpers.ts`).
- For tests or stories, add matching files under `__tests__/` or `__stories__/` adjacent to the panel.
