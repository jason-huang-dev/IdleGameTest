import type { SxProps, Theme } from "@mui/material/styles";
import { HUD_RADII } from "../theme/tokens";

export const enchantedShellSx: SxProps<Theme> = {
  position: "relative",
  width: {
    xs: "min(92vw, 640px)",
    sm: "min(92vw, 940px)",
    md: "min(90vw, 1280px)",
  },
  px: { xs: 1.5, md: 3.25 },
  pt: { xs: 1.5, md: 2.5 },
  pb: { xs: 3, md: 4 },
  borderRadius: HUD_RADII.shell,
  border: "none",
  background: "transparent",
  boxShadow: "none",
  overflow: "visible",
};
