import type { SxProps, Theme } from "@mui/material/styles";
import { HUD_COLORS } from "../theme/tokens";

export const goldBadgeSx: SxProps<Theme> = {
  position: "absolute",
  top: { xs: 16, md: 28 },
  left: { xs: 16, md: 32 },
  display: "flex",
  alignItems: "center",
  gap: 1,
  pointerEvents: "none",
  bgcolor: HUD_COLORS.badgeBackground,
  borderRadius: 999,
  border: `1px solid ${HUD_COLORS.badgeBorder}`,
  px: 2.5,
  py: 1,
  backdropFilter: "blur(14px)",
};

export const goldBadgeIconSx: SxProps<Theme> = {
  width: 32,
  height: 32,
  objectFit: "contain",
};

export const goldBadgeTextSx: SxProps<Theme> = {
  fontWeight: 600,
  fontSize: 20,
  letterSpacing: 1,
};
