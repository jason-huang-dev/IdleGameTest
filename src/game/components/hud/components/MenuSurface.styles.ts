import type { SxProps, Theme } from "@mui/material/styles";

const COVER_TOP = "#3b2616";
const COVER_BOTTOM = "#1c1007";
const COVER_TEXTURE =
  "repeating-linear-gradient(140deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 5px)";
export const menuSurfaceWrapperSx: SxProps<Theme> = {
  width: "100%",
  display: "flex",
  justifyContent: "center",
  mt: { xs: 0.5, md: -0.2 },
  px: { xs: 1, md: 2 },
  pointerEvents: "none",
  "& > *": {
    pointerEvents: "auto",
  },
};

export const bookShellSx: SxProps<Theme> = {
  width: "min(96vw, 1200px)",
  borderRadius: 12,
  padding: { xs: 0.6, md: 0.9 },
  border: "1px solid rgba(24,11,4,0.9)",
  backgroundImage: `linear-gradient(135deg, ${COVER_TOP}, ${COVER_BOTTOM}), ${COVER_TEXTURE}`,
  boxShadow: "0 24px 90px rgba(0,0,0,0.65)",
  position: "relative",
  transformOrigin: "top center",
  animation: "bookEnter 220ms ease-out",
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    inset: { xs: 4, md: 6 },
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.08)",
    opacity: 0.55,
    pointerEvents: "none",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    left: 4,
    right: 4,
    bottom: -14,
    height: 26,
    borderRadius: 12,
    boxShadow: "0 28px 45px rgba(0,0,0,0.45)",
    opacity: 0.65,
    pointerEvents: "none",
  },
  "@keyframes bookEnter": {
    from: { opacity: 0, transform: "scale(0.98)" },
    to: { opacity: 1, transform: "scale(1)" },
  },
};

export const bookInnerSx: SxProps<Theme> = {
  position: "relative",
  borderRadius: 10,
  padding: { xs: 14, md: 22 },
  overflow: "hidden",
  background: "#2c1a10",
  boxShadow: "inset 0 0 32px rgba(0,0,0,0.55)",
  "&::before": {
    content: '""',
    position: "absolute",
    left: 18,
    right: 18,
    bottom: -10,
    height: 26,
    borderRadius: 18,
    background: "linear-gradient(180deg, rgba(0,0,0,0.4), transparent)",
    filter: "blur(8px)",
    opacity: 0.7,
    pointerEvents: "none",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    inset: { xs: 8, md: 12 },
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.04)",
    opacity: 0.25,
    pointerEvents: "none",
  },
};

export const menuSurfaceInnerSx: SxProps<Theme> = {
  position: "relative",
  zIndex: 2,
  width: "100%",
  pointerEvents: "auto",
  padding: { xs: "20px 16px", md: "32px 38px" },
  display: "flex",
};

export const getBookContentGridSx = (hasRightColumn: boolean): SxProps<Theme> => ({
  display: "grid",
  gridTemplateColumns: hasRightColumn
    ? { xs: "1fr", md: "minmax(0,1fr) 34px minmax(0,1fr)" }
    : { xs: "1fr", md: "minmax(0,1fr)" },
  columnGap: { xs: 0, md: 0 },
  rowGap: { xs: 1.5, md: 0 },
  alignItems: "stretch",
  position: "relative",
  zIndex: 1,
});

export const pageColumnLeftSx: SxProps<Theme> = {
  padding: { xs: "1.25rem 1rem", md: "36px 24px 36px 36px" },
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
};

export const spineContentColumnSx: SxProps<Theme> = {
  display: { xs: "none", md: "block" },
  width: "100%",
  minWidth: 34,
  pointerEvents: "none",
};

export const pageColumnRightSx: SxProps<Theme> = {
  padding: { xs: "1.25rem 1rem 0", md: "36px 36px 36px 24px" },
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
};

export const paperLayerSx: SxProps<Theme> = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  zIndex: 0,
};
