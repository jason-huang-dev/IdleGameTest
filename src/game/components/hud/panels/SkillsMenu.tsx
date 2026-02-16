import { Box, Button, LinearProgress, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import {
  SKILL_DEFINITIONS,
  getXpForNextLevel,
  type SkillDefinition,
  type SkillKey,
  type SkillProgress,
} from "../../../wizardIdle/skills";

const ink = "#2b1a14";
const headingInk = "#7a441c";
const lineColor = "rgba(53,28,18,0.35)";
const highlightInk = "#c08a3a";

const tocColumnSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  height: "100%",
  border: `1px solid ${lineColor}`,
  borderRadius: 10,
  background: "linear-gradient(180deg,#fff4d3,#f8e2ba)",
  boxShadow: "inset 0 0 14px rgba(112,76,36,0.18)",
  padding: { xs: "0.95rem 0.95rem", md: "1.05rem 1.2rem 1.2rem" },
  minWidth: 0,
  position: "relative",
  overflow: "hidden",
  mt: { xs: 1.25, md: 0 },
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 6,
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.4)",
    opacity: 0.45,
    pointerEvents: "none",
  },
};

const tocHeadingSx: SxProps<Theme> = {
  letterSpacing: 1.6,
  color: headingInk,
  textTransform: "uppercase",
  mb: 0.8,
};

const tocListWrapperSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  gap: 0.65,
  flex: 1,
  overflowY: { xs: "visible", md: "auto" },
  mt: 1,
  pr: { xs: 0, md: 0.5 },
  scrollbarWidth: "thin",
};

const getTocRowSx = (active: boolean): SxProps<Theme> => ({
  display: "flex",
  alignItems: "stretch",
  gap: 0.65,
  flexDirection: "column",
  padding: "0.65rem 0.7rem 0.55rem",
  borderRadius: 6,
  border: `1px solid ${active ? highlightInk : "rgba(53,28,18,0.28)"}`,
  background: active ? "rgba(255,231,190,0.95)" : "rgba(255,250,240,0.98)",
  cursor: "pointer",
  transition: "border 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease",
  "&:hover": {
    borderColor: highlightInk,
    transform: "translateY(-1px)",
  },
});

const tocRowHeaderSx: SxProps<Theme> = {
  width: "100%",
  display: "flex",
  alignItems: "center",
  gap: 0.85,
};

const tocIconSx: SxProps<Theme> = {
  fontSize: 28,
  filter: "drop-shadow(0 1px 0 rgba(0,0,0,0.15))",
};

const tocRowInfoSx: SxProps<Theme> = {
  flex: 1,
  minWidth: 0,
};

const tocProgressWrapperSx: SxProps<Theme> = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: 0.35,
};

const tocProgressBarSx: SxProps<Theme> = {
  height: 6,
  borderRadius: 16,
  bgcolor: "rgba(43,26,20,0.15)",
  "& .MuiLinearProgress-bar": {
    borderRadius: 16,
    background: "linear-gradient(90deg,#c98230,#f3c576)",
  },
};

const detailsProgressBarSx: SxProps<Theme> = {
  height: 12,
  borderRadius: 999,
  bgcolor: "rgba(43,26,20,0.18)",
  "& .MuiLinearProgress-bar": {
    borderRadius: 999,
    background: "linear-gradient(90deg,#dba35a,#f7d18b)",
  },
};

const detailsPageSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  gap: 1.2,
  height: "100%",
};

const detailDividerSx: SxProps<Theme> = {
  height: 1,
  bgcolor: "rgba(43,26,20,0.2)",
  my: 1,
};

const formatter = new Intl.NumberFormat("en-US");

const formatXp = (value: number) => formatter.format(Math.max(0, Math.floor(value)));

type SkillEntry = {
  definition: SkillDefinition;
  progress: SkillProgress;
  xpTarget: number;
  percent: number;
};

export type SkillsMenuViewModel = {
  entries: SkillEntry[];
  selectedEntry: SkillEntry;
  xpRemaining: number;
  canLevelUp: boolean;
};

function buildSkillEntries(skills: Record<SkillKey, SkillProgress>): SkillEntry[] {
  return SKILL_DEFINITIONS.map((definition) => {
    const progress = skills[definition.key] ?? { key: definition.key, level: 1, exp: 0 };
    const xpTarget = getXpForNextLevel(definition, progress.level);
    const percent = xpTarget > 0 ? Math.min(100, (progress.exp / xpTarget) * 100) : 0;
    return { definition, progress, xpTarget, percent };
  });
}

export function createSkillsMenuViewModel(skills: Record<SkillKey, SkillProgress>, activeSkillKey: SkillKey) {
  const entries = buildSkillEntries(skills);
  const selectedEntry = entries.find((entry) => entry.definition.key === activeSkillKey) ?? entries[0];
  if (!selectedEntry) {
    throw new Error("No skill entries available");
  }
  const xpRemaining = Math.max(0, selectedEntry.xpTarget - selectedEntry.progress.exp);
  const canLevelUp = selectedEntry.progress.exp >= selectedEntry.xpTarget;
  return { entries, selectedEntry, xpRemaining, canLevelUp };
}

type DetailsPageProps = {
  viewModel: SkillsMenuViewModel;
  onLevelUp: (key: SkillKey) => void;
};

export function SkillsDetailsPage({ viewModel, onLevelUp }: DetailsPageProps) {
  const { selectedEntry, xpRemaining, canLevelUp } = viewModel;
  const xpText = `${formatXp(selectedEntry.progress.exp)} / ${formatXp(selectedEntry.xpTarget)} XP`;

  return (
    <Box sx={detailsPageSx}>
      <Typography variant="overline" sx={{ letterSpacing: 1.4, color: headingInk }}>
        Active Conduit
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography component="span" sx={{ fontSize: 46 }}>
          {selectedEntry.definition.icon}
        </Typography>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: ink }}>
            {selectedEntry.definition.title}
          </Typography>
          <Typography variant="body2" sx={{ color: "rgba(43,26,20,0.75)" }}>
            Channeling experience automatically
          </Typography>
        </Box>
        <Typography variant="subtitle1" sx={{ color: highlightInk, fontWeight: 700 }}>
          Lv. {selectedEntry.progress.level}
        </Typography>
      </Box>
      <Typography sx={{ color: "rgba(43,26,20,0.95)", lineHeight: 1.5 }}>
        {selectedEntry.definition.description}
      </Typography>

      <Box>
        <Typography variant="overline" sx={{ letterSpacing: 1.2, color: headingInk }}>
          Progress
        </Typography>
        <LinearProgress variant="determinate" value={selectedEntry.percent} sx={detailsProgressBarSx} />
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.5, color: "rgba(43,26,20,0.9)" }}>
          <Typography variant="caption">{xpText}</Typography>
          <Typography variant="caption">Next level in {formatXp(xpRemaining)} XP</Typography>
        </Box>
      </Box>

      <Box sx={detailDividerSx} />

      <Box>
        <Typography variant="subtitle2" sx={{ color: "rgba(43,26,20,0.7)", letterSpacing: 1 }}>
          What this influences
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ink, mt: 0.5 }}>{selectedEntry.definition.effect}</Typography>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ color: "rgba(43,26,20,0.7)", letterSpacing: 1 }}>
          Current Level
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, color: highlightInk }}>
          Lv. {selectedEntry.progress.level}
        </Typography>
        <Typography variant="body2" sx={{ color: "rgba(43,26,20,0.75)" }}>
          {formatXp(xpRemaining)} XP to reach Lv. {selectedEntry.progress.level + 1}
        </Typography>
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

      <Typography sx={{ mt: "auto", color: "rgba(43,26,20,0.65)", fontStyle: "italic" }}>
        {selectedEntry.definition.flavor}
      </Typography>
    </Box>
  );
}

type TocProps = {
  viewModel: SkillsMenuViewModel;
  onSelectSkill: (key: SkillKey) => void;
};

export function SkillsTableOfContentsPage({ viewModel, onSelectSkill }: TocProps) {
  const { entries, selectedEntry } = viewModel;

  return (
    <Box component="nav" aria-label="Skill index" sx={tocColumnSx}>
      <Typography variant="overline" sx={tocHeadingSx}>
        Table of Contents
      </Typography>
      <Box sx={tocListWrapperSx}>
        {entries.map((entry) => {
          const isActive = entry.definition.key === selectedEntry.definition.key;
          const readyToLevel = entry.progress.exp >= entry.xpTarget;
          return (
            <Box
              key={entry.definition.key}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              onClick={() => onSelectSkill(entry.definition.key)}
              onKeyUp={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectSkill(entry.definition.key);
                }
              }}
              sx={getTocRowSx(isActive)}
            >
              <Box sx={tocRowHeaderSx}>
                <Typography component="span" sx={tocIconSx}>
                  {entry.definition.icon}
                </Typography>
                <Box sx={tocRowInfoSx}>
                  <Typography sx={{ fontWeight: 600, color: ink, whiteSpace: "nowrap" }}>
                    {entry.definition.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "rgba(43,26,20,0.75)" }}>
                    Lv. {entry.progress.level}
                  </Typography>
                </Box>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 600, color: readyToLevel ? highlightInk : "rgba(43,26,20,0.65)" }}
                >
                  {readyToLevel ? "Ready" : "Training"}
                </Typography>
              </Box>
              <Box sx={tocProgressWrapperSx}>
                <LinearProgress variant="determinate" value={entry.percent} sx={tocProgressBarSx} />
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                    color: "rgba(43,26,20,0.8)",
                  }}
                >
                  <Typography variant="caption">
                    {formatXp(entry.progress.exp)} / {formatXp(entry.xpTarget)} XP
                  </Typography>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
