# HUD MVC Layer

This folder contains the HUD-specific model/controller utilities:

- `hud.config`: static configuration values (nav buttons, etc.).
- `hud.model`: selectors/derivations that prepare UI-friendly data.
- `hud.controller`: React hooks that manage HUD-specific state (selected menu, modal dismissal, etc.).

The HUD view components import from this layer rather than duplicating logic. When introducing new HUD behavior, update the model/controller here and keep outer components declarative.
