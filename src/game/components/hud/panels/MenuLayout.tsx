import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import type { ReactNode } from "react";

export const menuGridStyles: SxProps<Theme> = {
  display: "grid",
  gap: { xs: 2, md: 3 },
  gridTemplateColumns: { xs: "1fr", md: "1fr 3fr 2fr" },
};

type FloatingPanelProps = {
  children: ReactNode;
  span?: number;
  rowSpan?: number;
  columnStart?: number;
  rowStart?: number;
  variant?: "default" | "liquid";
  sx?: SxProps<Theme>;
};

const defaultPanelStyles: SxProps<Theme> = {
  p: { xs: 2, md: 3 },
  borderRadius: 4,
  background: "rgba(14,16,34,0.92)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
};

const liquidPanelStyles: SxProps<Theme> = {
  p: { xs: 2, md: 3 },
  borderRadius: 32,
  background: "linear-gradient(145deg, rgba(25,30,60,0.9), rgba(11,14,33,0.82))",
  border: "1px solid rgba(212,189,255,0.12)",
  boxShadow: "0 30px 90px rgba(5,5,15,0.5)",
  backdropFilter: "blur(26px)",
  position: "relative",
  overflow: "hidden",
  "&::after": {
    content: '""',
    position: "absolute",
    inset: -20,
    background: "radial-gradient(circle at 30% 20%, rgba(209,124,255,0.25), transparent 55%)",
    opacity: 0.4,
    pointerEvents: "none",
  },
};

export function FloatingPanel({
  children,
  span = 1,
  rowSpan = 1,
  columnStart,
  rowStart,
  variant = "default",
  sx,
}: FloatingPanelProps) {
  const clampSpan = Math.min(Math.max(span, 1), 3);
  const clampRowSpan = Math.max(rowSpan, 1);
  const clampColumnStart = columnStart ? Math.min(Math.max(columnStart, 1), 3) : null;
  const clampRowStart = rowStart ? Math.max(rowStart, 1) : null;
  const gridColumnMd = clampColumnStart ? `${clampColumnStart} / span ${clampSpan}` : `span ${clampSpan}`;
  const gridRowMd = clampRowStart ? `${clampRowStart} / span ${clampRowSpan}` : `span ${clampRowSpan}`;
  const visualStyles = variant === "liquid" ? liquidPanelStyles : defaultPanelStyles;
  const placementStyles: SxProps<Theme> = {
    gridColumn: { xs: "span 1", md: gridColumnMd },
    gridRow: { xs: "span 1", md: gridRowMd },
  };
  const mergedSx: SxProps<Theme> = sx
    ? Array.isArray(sx)
      ? [placementStyles, visualStyles, ...sx]
      : [placementStyles, visualStyles, sx]
    : [placementStyles, visualStyles];

  return <Box sx={mergedSx}>{children}</Box>;
}
