import type { SxProps, Theme } from "@mui/material/styles";

const MATTE_TOP = "#191b2d";
const MATTE_BASE = "#090a13";
const BORDER_OUTER = "rgba(255,255,255,0.12)";
const BORDER_INNER = "rgba(255,255,255,0.25)";
const BUTTON_BORDER = "rgba(255,255,255,0.18)";
const BUTTON_BORDER_ACTIVE = "rgba(255,198,120,0.8)";
const NOISE =
  "repeating-linear-gradient(125deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)";

export const navStripContainerSx: SxProps<Theme> = {
  width: "100%",
  display: "flex",
  justifyContent: "center",
  position: "relative",
  marginTop: { xs: -1, md: -2 },
  pointerEvents: "none",
  zIndex: 4,
  "& > *": {
    pointerEvents: "auto",
  },
};

export const navStripInnerSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: { xs: 0.75, md: 1.25 },
  padding: { xs: "4px 8px", md: "6px 12px" },
  borderRadius: 999,
  backgroundImage: `linear-gradient(180deg, ${MATTE_TOP}, ${MATTE_BASE}), ${NOISE}`,
  border: `1px solid ${BORDER_OUTER}`,
  boxShadow: "0 10px 32px rgba(0,0,0,0.65)",
  position: "relative",
  isolation: "isolate",
  width: "fit-content",
  maxWidth: "min(92vw, 520px)",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 2,
    borderRadius: 999,
    border: `1px solid ${BORDER_INNER}`,
    opacity: 0.35,
    pointerEvents: "none",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: 999,
    backgroundImage: NOISE,
    opacity: 0.3,
    mixBlendMode: "screen",
    pointerEvents: "none",
  },
};

export const getNavButtonSx = (isActive: boolean): SxProps<Theme> => ({
  width: { xs: 58, md: 64 },
  height: { xs: 58, md: 66 },
  borderRadius: 16,
  minWidth: 0,
  padding: 0,
  backgroundImage: isActive
    ? "linear-gradient(180deg, rgba(54,38,18,0.95), rgba(19,12,6,0.98))"
    : "linear-gradient(180deg, rgba(27,29,46,0.95), rgba(11,12,21,0.98))",
  border: `1px solid ${isActive ? BUTTON_BORDER_ACTIVE : BUTTON_BORDER}`,
  boxShadow: isActive
    ? "0 10px 20px rgba(0,0,0,0.7), inset 0 -12px 18px rgba(0,0,0,0.7)"
    : "0 8px 18px rgba(0,0,0,0.55), inset 0 -10px 16px rgba(0,0,0,0.6)",
  transition: "transform 180ms ease, border-color 200ms ease, box-shadow 200ms ease",
  position: "relative",
  isolation: "isolate",
  "&::before": isActive
    ? {
        content: '""',
        position: "absolute",
        top: -10,
        left: "50%",
        transform: "translateX(-50%)",
        width: 10,
        height: 12,
        borderRadius: "0 0 50% 50%",
        background: "linear-gradient(180deg, rgba(255,197,129,0.9), rgba(255,145,78,0.7))",
        boxShadow: "0 2px 10px rgba(255,183,102,0.7)",
        pointerEvents: "none",
      }
    : {},
  "&:hover": {
    transform: "translateY(-3px)",
  },
  "&:focus-visible": {
    outline: `2px solid ${BUTTON_BORDER_ACTIVE}`,
    outlineOffset: 2,
  },
});

export const navIconSx: SxProps<Theme> = {
  width: { xs: 32, md: 36 },
  height: { xs: 32, md: 36 },
  objectFit: "contain",
  filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.65))",
};
