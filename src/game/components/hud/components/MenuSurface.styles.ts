import type { SxProps, Theme } from "@mui/material/styles";

export const menuSurfaceWrapperSx: SxProps<Theme> = {
  position: "relative",
  zIndex: 1,
  width: "100%",
  mt: { xs: -0.25, md: -0.75 },
  px: { xs: 0.25, sm: 0.75, md: 1 },
  pt: { xs: 1.25, md: 1.75 },
};

export const menuSurfaceInnerSx: SxProps<Theme> = {
  width: "100%",
  pointerEvents: "auto",
  position: "relative",
  zIndex: 1,
  background: "transparent",
};
