import { Box, Button, LinearProgress, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import {
  SKILL_DEFINITIONS,
  getXpForNextLevel,
  type SkillDefinition,
  type SkillKey,
  type SkillProgress,
} from "../../../wizardIdle/skills";

const panelWrapperSx: SxProps<Theme> = {
  width: { xs: "100%", md: "92%" },
  mx: "auto",
  background: "linear-gradient(135deg, rgba(7,9,20,0.92), rgba(14,18,36,0.82))",
  borderRadius: 5,
  border: "1px solid rgba(255,255,255,0.12)",
  boxShadow: "0 38px 120px rgba(0,0,0,0.55)",
  backdropFilter: "blur(18px)",
  p: { xs: 2, md: 3 },
};

const contentGridSx: SxProps<Theme> = {
  display: "grid",
  gap: { xs: 2, md: 3 },
  gridTemplateColumns: { xs: "1fr", md: "1.05fr 1.6fr 1.1fr" },
  alignItems: "stretch",
};

const cardBaseSx: SxProps<Theme> = {
  borderRadius: 4,
  border: "1px solid rgba(255,255,255,0.09)",
  background: "radial-gradient(circle at top, rgba(22,28,64,0.55), rgba(7,10,24,0.85))",
  boxShadow: "inset 0 0 30px rgba(255,255,255,0.04)",
  p: { xs: 1.75, md: 2.25 },
  display: "flex",
  flexDirection: "column",
  gap: 1,
};

const skillListCardSx: SxProps<Theme> = {
  ...cardBaseSx,
  gap: { xs: 1.25, md: 1.5 },
  background: "linear-gradient(160deg, rgba(11,14,29,0.86), rgba(5,7,18,0.78))",
};

const skillRowsSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  gap: { xs: 1, md: 1.2 },
};

const getSkillRowSx = (active: boolean): SxProps<Theme> => ({
  display: "flex",
  alignItems: "center",
  gap: { xs: 0.9, md: 1.15 },
  minHeight: 72,
  borderRadius: 999,
  px: { xs: 1, md: 1.25 },
  py: { xs: 0.9, md: 1.05 },
  border: active ? "1px solid rgba(255,214,153,0.9)" : "1px solid rgba(255,255,255,0.08)",
  background: active
    ? "linear-gradient(120deg, rgba(255,214,153,0.1), rgba(255,255,255,0.02))"
    : "rgba(255,255,255,0.02)",
  boxShadow: active ? "0 16px 45px rgba(255,214,153,0.18)" : "none",
  cursor: "pointer",
  position: "relative",
  overflow: "hidden",
  transition: "border 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
  outline: "none",
  "&:hover": {
    borderColor: "rgba(255,214,153,0.6)",
    transform: "translateY(-1px)",
  },
  "&:focus-visible": {
    borderColor: "rgba(255,214,153,0.9)",
    boxShadow: "0 0 0 2px rgba(255,214,153,0.35)",
  },
});

const getSelectorRingSx = (active: boolean): SxProps<Theme> => ({
  width: 26,
  height: 26,
  borderRadius: "50%",
  border: active ? "1px solid rgba(255,214,153,0.9)" : "1px solid rgba(255,255,255,0.35)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  background: active
    ? "radial-gradient(circle, rgba(255,214,153,0.55), rgba(255,214,153,0.18))"
    : "transparent",
});

const getSelectorDotSx = (active: boolean): SxProps<Theme> => ({
  width: 12,
  height: 12,
  borderRadius: "50%",
  background: active ? "rgba(255,214,153,0.95)" : "transparent",
  boxShadow: active ? "0 0 12px rgba(255,214,153,0.85)" : "inset 0 0 0 1px rgba(255,255,255,0.45)",
});

const formatter = new Intl.NumberFormat("en-US");

const formatXp = (value: number) => formatter.format(Math.max(0, Math.floor(value)));

function buildSkillEntries(
  skills: Record<SkillKey, SkillProgress>,
): Array<{
  definition: SkillDefinition;
  progress: SkillProgress;
  xpTarget: number;
  percent: number;
}> {
  return SKILL_DEFINITIONS.map((definition) => {
    const progress = skills[definition.key] ?? { key: definition.key, level: 1, exp: 0 };
    const xpTarget = getXpForNextLevel(definition, progress.level);
    const percent = xpTarget > 0 ? Math.min(100, (progress.exp / xpTarget) * 100) : 0;
    return { definition, progress, xpTarget, percent };
  });
}

type SkillsMenuProps = {
  skills: Record<SkillKey, SkillProgress>;
  activeSkillKey: SkillKey;
  onSelectSkill: (key: SkillKey) => void;
  onLevelUp: (key: SkillKey) => void;
};

export function SkillsMenu({ skills, activeSkillKey, onSelectSkill, onLevelUp }: SkillsMenuProps) {
  const entries = buildSkillEntries(skills);
  const selectedEntry = entries.find((entry) => entry.definition.key === activeSkillKey) ?? entries[0];
  if (!selectedEntry) return null;
  const xpRemaining = Math.max(0, selectedEntry.xpTarget - selectedEntry.progress.exp);
  const canLevelUp = selectedEntry.progress.exp >= selectedEntry.xpTarget;

  return (
    <Box sx={panelWrapperSx}>
      <Box sx={contentGridSx}>
        <Box sx={cardBaseSx}>
          <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.6)", letterSpacing: 1.2 }}>
            Active Conduit
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <Typography component="span" sx={{ fontSize: 38 }}>
              {selectedEntry.definition.icon}
            </Typography>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {selectedEntry.definition.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                Channeling experience automatically
              </Typography>
            </Box>
          </Box>
          <Typography sx={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.5 }}>
            {selectedEntry.definition.description}
          </Typography>
          <Box sx={{ pt: 1 }}>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
              Level {selectedEntry.progress.level}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={selectedEntry.percent}
              sx={{
                mt: 0.75,
                height: 10,
                borderRadius: 999,
                bgcolor: "rgba(255,255,255,0.08)",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 999,
                  background: "linear-gradient(90deg,#ffb347,#ffd479)",
                },
              }}
            />
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.5 }}>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.68)" }}>
                {formatXp(selectedEntry.progress.exp)} / {formatXp(selectedEntry.xpTarget)} XP
              </Typography>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.8)" }}>
                Next in {formatXp(xpRemaining)} XP
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            color="warning"
            sx={{ mt: 1, fontWeight: 700, alignSelf: "flex-start" }}
            disabled={!canLevelUp}
            onClick={() => onLevelUp(selectedEntry.definition.key)}
          >
            Level Up
          </Button>
        </Box>

        <Box sx={skillListCardSx}>
          <Typography variant="overline" sx={{ letterSpacing: 1.6, color: "rgba(255,255,255,0.65)" }}>
            Skill Index
          </Typography>
          <Box sx={skillRowsSx}>
            {entries.map((entry) => {
              const { definition, progress, percent, xpTarget } = entry;
              const isActive = definition.key === activeSkillKey;
              const readyToLevel = progress.exp >= xpTarget;
              return (
                <Box
                  key={definition.key}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectSkill(definition.key)}
                  onKeyUp={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectSkill(definition.key);
                    }
                  }}
                  sx={getSkillRowSx(isActive)}
                >
                  <Box sx={getSelectorRingSx(isActive)}>
                    <Box sx={getSelectorDotSx(isActive)} />
                  </Box>
                  <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, minWidth: 0 }}>
                        <Typography component="span" sx={{ fontSize: 24 }}>
                          {definition.icon}
                        </Typography>
                        <Typography sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                          {definition.title}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>
                        Lv. {progress.level}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={percent}
                      sx={{
                        height: 8,
                        borderRadius: 999,
                        bgcolor: "rgba(255,255,255,0.08)",
                        "& .MuiLinearProgress-bar": {
                          borderRadius: 999,
                          background: isActive
                            ? "linear-gradient(90deg,#ffb347,#ffd479)"
                            : "linear-gradient(90deg,rgba(255,255,255,0.45),rgba(255,255,255,0.15))",
                        },
                      }}
                    />
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        color: "rgba(255,255,255,0.65)",
                      }}
                    >
                      <Typography variant="caption">
                        {formatXp(progress.exp)} / {formatXp(xpTarget)} XP
                      </Typography>
                      {isActive && (
                        <Typography
                          variant="caption"
                          sx={{
                            color: readyToLevel ? "rgba(255,214,153,0.95)" : "rgba(255,255,255,0.65)",
                            fontWeight: 600,
                          }}
                        >
                          {readyToLevel ? "Ready to Level" : "Receiving EXP"}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box sx={cardBaseSx}>
          <Typography variant="overline" sx={{ letterSpacing: 1.2, color: "rgba(255,255,255,0.65)" }}>
            Skill Details
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {selectedEntry.definition.title}
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.78)" }}>
            {selectedEntry.definition.description}
          </Typography>
          <Box sx={{ mt: 1.5 }}>
            <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.65)", letterSpacing: 1 }}>
              What this influences
            </Typography>
            <Typography sx={{ fontWeight: 600, color: "rgba(255,255,255,0.85)", mt: 0.5 }}>
              {selectedEntry.definition.effect}
            </Typography>
          </Box>
          <Box sx={{ mt: 1.5 }}>
            <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.65)", letterSpacing: 1 }}>
              Current Level
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#ffd59f" }}>
              Lv. {selectedEntry.progress.level}
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
              {formatXp(xpRemaining)} XP to reach Lv. {selectedEntry.progress.level + 1}
            </Typography>
          </Box>
          <Typography sx={{ mt: "auto", color: "rgba(255,255,255,0.55)", fontStyle: "italic" }}>
            {selectedEntry.definition.flavor}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
