import { Box, Button, LinearProgress, Paper } from "@mui/material";
import type { WizardIdleState } from "../../../wizardIdle/types";
import {
  getWraithContainerSx,
  respawnButtonSx,
  wraithPaperSx,
  wraithProgressSx,
} from "./WraithHealthOverlay.styles";

type WraithEntity = WizardIdleState["wraiths"][number];

export type WraithHealthOverlayProps = {
  wraiths: WizardIdleState["wraiths"];
  wraithPositions: Record<string, { x: number; y: number } | null>;
  onRespawn: (id: string) => void;
};

export function WraithHealthOverlay({ wraiths, wraithPositions, onRespawn }: WraithHealthOverlayProps) {
  return (
    <>
      {wraiths.map((w: WraithEntity) => {
        const pos = wraithPositions[w.id];
        if (!pos) return null;
        const hpPct = Math.max(0, Math.min(1, w.hp / w.hpMax));
        return (
          <Box key={w.id} sx={getWraithContainerSx(`${pos.x * 100}%`, `${pos.y * 100}%`, w.awaitingRespawn)}>
            {w.awaitingRespawn ? (
              <Button variant="contained" color="error" size="medium" onClick={() => onRespawn(w.id)} sx={respawnButtonSx}>
                Spawn
              </Button>
            ) : (
              <Paper sx={wraithPaperSx}>
                <LinearProgress variant="determinate" value={hpPct * 100} sx={wraithProgressSx} />
              </Paper>
            )}
          </Box>
        );
      })}
    </>
  );
}
