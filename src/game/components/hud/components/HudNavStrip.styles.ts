import type { SxProps, Theme } from "@mui/material/styles";
import { HUD_COLORS, HUD_RADII, HUD_SHADOWS } from "../theme/tokens";

export const navStripContainerSx: SxProps<Theme> = {
  position: "relative",
  zIndex: 2,
  display: "flex",
  justifyContent: "center",
  mb: { xs: -0.4, md: -0.8 },
};

export const navStripFrameSx: SxProps<Theme> = {
  width: "clamp(300px, 36%, 460px)",
  height: { xs: 54, md: 62 },
  borderRadius: HUD_RADII.navFrame,
  border: `1px solid ${HUD_COLORS.navBorder}`,
  background: `linear-gradient(180deg, ${HUD_COLORS.navGradientTop}, ${HUD_COLORS.navGradientBottom})`,
  boxShadow: HUD_SHADOWS.navInset,
  display: "flex",
  alignItems: "stretch",
  justifyContent: "center",
  overflow: "hidden",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: -4,
    left: 12,
    right: 12,
    height: 6,
    borderRadius: "0 0 8px 8px",
    background: "linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0))",
    opacity: 0.35,
    pointerEvents: "none",
  },
};

export const getNavButtonSx = (isActive: boolean, showDivider: boolean): SxProps<Theme> => ({
  flex: 1,
  minWidth: 0,
  height: "100%",
  borderRadius: 0,
  color: HUD_COLORS.hudText,
  textTransform: "none",
  fontSize: { xs: 16, md: 18 },
  letterSpacing: 0.8,
  px: 0,
  gap: isActive ? 0.75 : 0,
  position: "relative",
  overflow: "hidden",
  background: "transparent",
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: `linear-gradient(180deg, ${HUD_COLORS.navHighlight}, rgba(255,205,133,0.05))`,
    opacity: isActive ? 1 : 0,
    transition: "opacity 0.2s ease",
  },
  "&:hover": {
    background: HUD_COLORS.navHover,
  },
  ...(showDivider
    ? {
        borderRight: `1px solid ${HUD_COLORS.navDivider}`,
      }
    : {}),
});

export const getNavIconSx = (isActive: boolean): SxProps<Theme> => ({
  width: { xs: 34, md: 38 },
  height: { xs: 34, md: 38 },
  objectFit: "contain",
  zIndex: 1,
  transition: "transform 0.2s ease",
  transform: isActive ? "scale(1)" : "scale(0.92)",
});

export const getNavLabelSx = (isActive: boolean): SxProps<Theme> => ({
  fontSize: { xs: 18, md: 20 },
  fontWeight: 600,
  whiteSpace: "nowrap",
  opacity: isActive ? 1 : 0,
  transition: "opacity 0.2s ease",
  zIndex: 1,
  display: isActive ? "inline-flex" : "none",
  pl: isActive ? 0.5 : 0,
});
