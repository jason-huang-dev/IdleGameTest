import { Box, Typography } from "@mui/material";
import { goldBadgeIconSx, goldBadgeSx, goldBadgeTextSx } from "./GoldBadge.styles";

export type GoldBadgeProps = {
  goldDisplay: string;
};

export function GoldBadge({ goldDisplay }: GoldBadgeProps) {
  return (
    <Box sx={goldBadgeSx}>
      <Box component="img" src="/crystals/PNG/simple/5.png" alt="Gold" sx={goldBadgeIconSx} />
      <Typography sx={goldBadgeTextSx}>{goldDisplay}</Typography>
    </Box>
  );
}
