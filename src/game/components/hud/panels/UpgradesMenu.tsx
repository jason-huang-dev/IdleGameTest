import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { FloatingPanel, menuGridStyles } from "./MenuLayout";

const UPGRADE_ITEMS = [
  {
    key: "ember_staff",
    name: "Ember Staff",
    cost: "150",
    description: "Empowers basic attacks with a searing afterburn.",
    icon: "/wizards/PNG/wizard_fire/1_IDLE_000.png",
  },
  {
    key: "crystal_codex",
    name: "Crystal Codex",
    cost: "320",
    description: "Boosts Arcane Focus gains by channeling ancient text.",
    icon: "/effects/PNG/Explosion_1/Explosion_4.png",
  },
  {
    key: "ember_crystal",
    name: "Ember Crystal",
    cost: "245",
    description: "Stores blazing charges that erupt on impact.",
    icon: "/crystals/PNG/simple/16.png",
  },
] as const;

const DEFAULT_UPGRADE_KEY = UPGRADE_ITEMS[0].key;

export function UpgradesMenu() {
  const [activeKey, setActiveKey] = useState<string>(DEFAULT_UPGRADE_KEY);
  const activeItem = UPGRADE_ITEMS.find((item) => item.key === activeKey) ?? UPGRADE_ITEMS[0];

  return (
    <Box sx={menuGridStyles}>
      <FloatingPanel span={2} columnStart={1}>
        <Typography variant="overline" sx={{ letterSpacing: 2, color: "rgba(255,255,255,0.6)" }}>
          Artifact Armory
        </Typography>
        <Box sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 1 }}>
          {UPGRADE_ITEMS.map((item) => {
            const selected = item.key === activeKey;
            return (
              <Box
                key={item.key}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  borderRadius: 3,
                  border: selected ? "1px solid rgba(255,205,133,0.8)" : "1px solid rgba(255,255,255,0.1)",
                  padding: 1.25,
                  background: selected ? "rgba(255,255,255,0.05)" : "transparent",
                  transition: "border 0.2s, background 0.2s",
                  cursor: "pointer",
                }}
                onClick={() => setActiveKey(item.key)}
              >
                <Box component="img" src={item.icon} alt={item.name} sx={{ width: 56, height: 56, borderRadius: 2, objectFit: "cover" }} />
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 600 }}>{item.name}</Typography>
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)" }}>
                    Coins {item.cost}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="warning"
                  size="small"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveKey(item.key);
                  }}
                >
                  Buy
                </Button>
              </Box>
            );
          })}
        </Box>
      </FloatingPanel>

      <FloatingPanel span={1} columnStart={3}>
        <Typography variant="overline" sx={{ letterSpacing: 2, color: "rgba(255,255,255,0.6)" }}>
          Artifact Details
        </Typography>
        <Typography variant="h6" sx={{ mt: 1, fontWeight: 700 }}>
          {activeItem.name}
        </Typography>
        <Typography sx={{ mt: 1.5, color: "rgba(255,255,255,0.85)" }}>
          {activeItem.description}
        </Typography>
      </FloatingPanel>
    </Box>
  );
}
