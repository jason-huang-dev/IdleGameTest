import type { SxProps, Theme } from "@mui/material/styles";
import { HUD_COLORS } from "../theme/tokens";

export const getWraithContainerSx = (
  left: string,
  top: string,
  awaitingRespawn: boolean,
): SxProps<Theme> => ({
  position: "absolute",
  left,
  top,
  transform: "translate(-50%, -140%)",
  pointerEvents: awaitingRespawn ? "auto" : "none",
});

export const respawnButtonSx: SxProps<Theme> = {
  fontWeight: 700,
};

export const wraithPaperSx: SxProps<Theme> = {
  borderRadius: 999,
  px: 2,
  py: 0.5,
  bgcolor: "rgba(7,7,16,0.9)",
  border: `1px solid ${HUD_COLORS.badgeBorder}`,
};

export const wraithProgressSx: SxProps<Theme> = {
  width: 220,
  height: 10,
  borderRadius: 999,
  bgcolor: "rgba(255,255,255,0.08)",
  "& .MuiLinearProgress-bar": {
    borderRadius: 999,
    background: "linear-gradient(90deg, #31ff9f, #96ff5e)",
  },
};
