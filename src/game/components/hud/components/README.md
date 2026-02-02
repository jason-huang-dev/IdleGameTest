# HUD Components

This folder contains presentation-only React components that assemble the HUD surface:

- **EnchantedShell**: defines the bounding surface area and spacing used by the HUD.
- **HudNavStrip**: renders the embedded navigation control bar and emits `onSelect` events.
- **MenuSurface**: hosts whichever menu/modal content is currently active (skills, quests, etc.).
- **GoldBadge**: floating badge for the player's gold/coins display.
- **WraithHealthOverlay**: per-wraith health bars and respawn controls, positioned relative to the stage.

Each component owns a matching `*.styles.ts` file containing its `sx` definitions. When adding new HUD widgets, colocate the component with its styles here and keep the logic in the MVC layer.
