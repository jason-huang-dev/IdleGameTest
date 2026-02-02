import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

const magicPanelWrapperSx: SxProps<Theme> = {
  width: { xs: "100%", md: "92%" },
  mx: "auto",
  background: "linear-gradient(135deg, rgba(9,12,28,0.92), rgba(12,16,34,0.85))",
  borderRadius: 5,
  border: "1px solid rgba(255,255,255,0.12)",
  boxShadow: "0 38px 120px rgba(0,0,0,0.55)",
  backdropFilter: "blur(18px)",
  p: { xs: 2, md: 3 },
};

const magicGridSx: SxProps<Theme> = {
  display: "grid",
  gap: { xs: 2, md: 3 },
  gridTemplateColumns: { xs: "1fr", md: "0.85fr 1.6fr 1.1fr" },
  gridAutoRows: "minmax(0, auto)",
  alignItems: "stretch",
};

const magicCardBaseSx: SxProps<Theme> = {
  borderRadius: 4,
  border: "1px solid rgba(255,255,255,0.09)",
  background: "radial-gradient(circle at top, rgba(22,28,64,0.55), rgba(7,10,24,0.85))",
  boxShadow: "inset 0 0 30px rgba(255,255,255,0.04)",
  p: { xs: 1.75, md: 2.25 },
  display: "flex",
  flexDirection: "column",
  gap: 1.25,
};

const verticalGaugeContainerSx: SxProps<Theme> = {
  mt: 2,
  height: { xs: 260, md: 320 },
  display: "flex",
  justifyContent: "center",
  alignItems: "stretch",
};

const verticalGaugeTrackSx: SxProps<Theme> = {
  width: 68,
  borderRadius: 999,
  background: "rgba(255,255,255,0.08)",
  position: "relative",
  overflow: "hidden",
  boxShadow: "inset 0 0 12px rgba(0,0,0,0.35)",
};

const verticalGaugeFillSx: SxProps<Theme> = {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  borderRadius: 999,
  background: "linear-gradient(180deg,#7f7bff,#53d3ff)",
  boxShadow: "0 0 25px rgba(83,211,255,0.45)",
};

const magicTreeGridSx: SxProps<Theme> = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0,1fr))",
  gap: 2,
  width: "100%",
};

const treeNodeSx: SxProps<Theme> = {
  borderRadius: 3,
  border: "1px solid rgba(255,255,255,0.12)",
  background: "linear-gradient(160deg, rgba(255,255,255,0.04), rgba(255,255,255,0.08))",
  textAlign: "center",
  py: 1.5,
  px: 1,
  fontWeight: 600,
  color: "rgba(255,255,255,0.9)",
};

const riteCardSx: SxProps<Theme> = {
  ...magicCardBaseSx,
  gridColumn: { xs: "span 1", md: "3 / span 1" },
};

const attunementCardSx: SxProps<Theme> = {
  ...magicCardBaseSx,
  gridColumn: { xs: "span 1", md: "3 / span 1" },
};

export function MagicMenu() {
  const magicExp = 1240;
  const expTarget = 2000;
  const fillPercent = Math.min(1, magicExp / expTarget);

  return (
    <Box sx={magicPanelWrapperSx}>
      <Typography variant="overline" sx={{ letterSpacing: 2, color: "rgba(255,255,255,0.65)" }}>
        Arcane Resonance Console
      </Typography>
      <Box sx={magicGridSx}>
        <Box
          sx={{
            ...magicCardBaseSx,
            gridColumn: { xs: "span 1", md: "1 / span 1" },
            gridRow: { xs: "span 1", md: "span 2" },
          }}
        >
          <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.6)", letterSpacing: 1.2 }}>
            Magic EXP
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box component="img" src="/crystals/PNG/simple/19.png" alt="Magic" sx={{ width: 36, height: 36 }} />
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {magicExp.toLocaleString()}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
            {expTarget - magicExp} EXP to next resonance
          </Typography>
          <Box sx={verticalGaugeContainerSx}>
            <Box sx={verticalGaugeTrackSx}>
              <Box sx={{ ...verticalGaugeFillSx, height: `${fillPercent * 100}%` }} />
            </Box>
          </Box>
          <Typography variant="caption" sx={{ alignSelf: "center", color: "rgba(255,255,255,0.7)" }}>
            Attuned {Math.round(fillPercent * 100)}%
          </Typography>
        </Box>

        <Box
          sx={{
            ...magicCardBaseSx,
            gridColumn: { xs: "span 1", md: "2 / span 1" },
            gridRow: { xs: "span 1", md: "span 2" },
          }}
        >
          <Typography variant="overline" sx={{ letterSpacing: 1.2, color: "rgba(255,255,255,0.65)" }}>
            Magic Skill Tree
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.75)" }}>
            Weave Elemental, Astral, and Temporal paths to specialize your rites. Nodes below unlock with magic EXP.
          </Typography>
          <Box sx={{ mt: 2, flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            <Box sx={magicTreeGridSx}>
              <Box sx={treeNodeSx}>Elemental Bloom</Box>
              <Box sx={treeNodeSx}>Astral Lens</Box>
              <Box sx={treeNodeSx}>Temporal Echo</Box>
            </Box>
            <Box sx={magicTreeGridSx}>
              <Box sx={treeNodeSx}>Flame Sigil</Box>
              <Box sx={treeNodeSx}>Starfall Rite</Box>
              <Box sx={treeNodeSx}>Chrono Step</Box>
            </Box>
            <Box sx={magicTreeGridSx}>
              <Box sx={treeNodeSx}>Inferno Circuit</Box>
              <Box sx={treeNodeSx}>Void Prism</Box>
              <Box sx={treeNodeSx}>Paradox Loop</Box>
            </Box>
          </Box>
        </Box>

        <Box sx={{ ...riteCardSx, gridRow: { xs: "span 1", md: "1 / span 1" } }}>
          <Typography variant="overline" sx={{ letterSpacing: 1.2, color: "rgba(255,255,255,0.65)" }}>
            Active Rite
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Astral Surge
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>
            Harnesses cosmic tides to amplify spell bolts with starlight. Crits emit a spectral aftershock.
          </Typography>
        </Box>

        <Box sx={{ ...attunementCardSx, gridRow: { xs: "span 1", md: "2 / span 1" } }}>
          <Typography variant="overline" sx={{ letterSpacing: 1.2, color: "rgba(255,255,255,0.65)" }}>
            Attunement
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.78)" }}>
            “Attunement determines how deeply magic answers your call.” Spend resonance to unlock rituals, bolster rites,
            and bind enchanted paths throughout the skill tree.
          </Typography>
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)", letterSpacing: 1 }}>
              Current Channel
            </Typography>
            <Typography sx={{ fontWeight: 600 }}>Luminous Orbit</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)", letterSpacing: 1, mt: 1 }}>
              Next Unlock
            </Typography>
            <Typography sx={{ fontWeight: 600 }}>Celestial Overdrive (2,000 EXP)</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
