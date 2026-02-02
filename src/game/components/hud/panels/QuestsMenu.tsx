import { Box, Button, LinearProgress, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import type { SkillKey, SkillProgress } from "../../../wizardIdle/skills";
import {
  QUEST_DEFINITIONS,
  QUEST_DEFINITION_MAP,
  checkQuestUnlocked,
  getQuestGoldTarget,
  getUnlockDescription,
  type QuestKey,
  type QuestRuntimeState,
  type QuestState,
} from "./quests.config";

const numberFormatter = new Intl.NumberFormat("en-US");

const formatNumber = (value: number) => numberFormatter.format(Math.max(0, Math.floor(value)));

const formatTimer = (seconds: number) => {
  const safeValue = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safeValue / 60)
    .toString()
    .padStart(2, "0");
  const secs = (safeValue % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const fallbackRuntime: QuestRuntimeState = { level: 0, elapsed: 0, isActive: false };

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

const questListCardSx: SxProps<Theme> = {
  ...cardBaseSx,
  gap: { xs: 1.25, md: 1.5 },
  background: "linear-gradient(160deg, rgba(11,14,29,0.86), rgba(5,7,18,0.78))",
};

const getQuestRowSx = (selected: boolean): SxProps<Theme> => ({
  borderRadius: 3,
  border: selected ? "1px solid rgba(110,200,255,0.9)" : "1px solid rgba(255,255,255,0.08)",
  p: { xs: 1.1, md: 1.35 },
  background: selected ? "rgba(110,200,255,0.08)" : "rgba(255,255,255,0.02)",
  display: "flex",
  flexDirection: "column",
  gap: 0.75,
  cursor: "pointer",
  outline: "none",
  transition: "border 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
  "&:hover": {
    borderColor: "rgba(110,200,255,0.6)",
    transform: "translateY(-1px)",
  },
  "&:focus-visible": {
    borderColor: "rgba(110,200,255,0.9)",
    boxShadow: "0 0 0 2px rgba(110,200,255,0.35)",
  },
});

const getQuestSelectorRingSx = (active: boolean): SxProps<Theme> => ({
  width: 28,
  height: 28,
  borderRadius: "50%",
  border: active ? "1px solid rgba(110,200,255,0.9)" : "1px solid rgba(255,255,255,0.35)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: active ? "radial-gradient(circle, rgba(110,200,255,0.4), rgba(110,200,255,0.1))" : "transparent",
  transition: "border 0.2s ease, background 0.2s ease",
});

const getQuestSelectorDotSx = (active: boolean): SxProps<Theme> => ({
  width: 12,
  height: 12,
  borderRadius: "50%",
  background: active ? "rgba(110,200,255,0.95)" : "transparent",
  boxShadow: active ? "0 0 10px rgba(110,200,255,0.8)" : "inset 0 0 0 1px rgba(255,255,255,0.4)",
  transition: "background 0.2s ease, box-shadow 0.2s ease",
});

type QuestsMenuProps = {
  skills: Record<SkillKey, SkillProgress>;
  selectedQuestKey: QuestKey;
  onSelectQuest: (key: QuestKey) => void;
  currentTier: number;
  currentGold: number;
  questState: QuestState;
  onActivateQuest: (key: QuestKey) => void;
  activeQuestKey: QuestKey | null;
};

export function QuestsMenu({
  skills,
  selectedQuestKey,
  onSelectQuest,
  currentTier,
  currentGold,
  questState,
  onActivateQuest,
  activeQuestKey,
}: QuestsMenuProps) {
  const selectedDefinition = QUEST_DEFINITION_MAP[selectedQuestKey] ?? QUEST_DEFINITIONS[0];
  const selectedRuntime = questState[selectedDefinition.key] ?? fallbackRuntime;
  const selectedUnlocked = checkQuestUnlocked(selectedDefinition, questState, skills);
  const selectedGoldTarget = getQuestGoldTarget(selectedDefinition, selectedRuntime);
  const selectedGoldProgress = clamp01(currentGold / selectedGoldTarget);
  const selectedCanAfford = currentGold >= selectedGoldTarget;
  const selectedTimerProgress = selectedRuntime.isActive
    ? clamp01(selectedRuntime.elapsed / selectedDefinition.durationSec)
    : 0;
  const selectedTimeRemaining = selectedRuntime.isActive
    ? Math.max(0, selectedDefinition.durationSec - selectedRuntime.elapsed)
    : selectedDefinition.durationSec;

  const questCards = QUEST_DEFINITIONS.map((definition) => {
    const runtime = questState[definition.key] ?? fallbackRuntime;
    const unlocked = checkQuestUnlocked(definition, questState, skills);
    const goldTarget = getQuestGoldTarget(definition, runtime);
    const hasGold = currentGold >= goldTarget;
    const goldProgress = clamp01(currentGold / goldTarget);
    const timerProgress = runtime.isActive ? clamp01(runtime.elapsed / definition.durationSec) : 0;
    const timeRemaining = runtime.isActive ? Math.max(0, definition.durationSec - runtime.elapsed) : definition.durationSec;
    return {
      definition,
      runtime,
      unlocked,
      goldTarget,
      hasGold,
      goldProgress,
      timerProgress,
      timeRemaining,
    };
  });

  const handleActivate = (questKey: QuestKey) => {
    const definition = QUEST_DEFINITION_MAP[questKey];
    const runtime = questState[questKey] ?? fallbackRuntime;
    const unlocked = checkQuestUnlocked(definition, questState, skills);
    const hasGold = currentGold >= getQuestGoldTarget(definition, runtime);
    if (!unlocked || !hasGold) return;
    onSelectQuest(questKey);
    onActivateQuest(questKey);
  };

  return (
    <Box sx={panelWrapperSx}>
      <Typography variant="overline" sx={{ letterSpacing: 2, color: "rgba(255,255,255,0.65)" }}>
        Arcane Research Array
      </Typography>
      <Box sx={contentGridSx}>
        <Box sx={cardBaseSx}>
          <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.6)", letterSpacing: 1.2 }}>
            Active Study
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {selectedDefinition.name}
          </Typography>
          <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.65)" }}>
            {selectedDefinition.topic}
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.82)", lineHeight: 1.5 }}>
            {selectedDefinition.description}
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", pt: 1 }}>
            <Box>
              <Typography variant="caption" sx={{ textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                Level
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: "#ffd59f" }}>
                {selectedRuntime.level}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
                Status
              </Typography>
              <Typography sx={{ fontWeight: 600 }}>
                {!selectedUnlocked
                  ? "Locked"
                  : selectedRuntime.isActive
                    ? "Studying"
                    : selectedCanAfford
                      ? "Ready"
                      : "Earn Gold"}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ pt: 1 }}>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.65)", textTransform: "uppercase" }}>
              Study Timer ({formatTimer(selectedTimeRemaining)})
            </Typography>
            <LinearProgress
              variant="determinate"
              value={selectedTimerProgress * 100}
              sx={{
                mt: 0.5,
                height: 10,
                borderRadius: 999,
                bgcolor: "rgba(255,255,255,0.08)",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 999,
                  background: "linear-gradient(90deg,#54d2ff,#8678ff)",
                },
              }}
            />
          </Box>
          <Box sx={{ pt: 1 }}>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.65)", textTransform: "uppercase" }}>
              Gold Intake ({formatNumber(currentGold)} / {formatNumber(selectedGoldTarget)})
            </Typography>
            <LinearProgress
              variant="determinate"
              value={selectedGoldProgress * 100}
              sx={{
                mt: 0.5,
                height: 10,
                borderRadius: 999,
                bgcolor: "rgba(255,255,255,0.08)",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 999,
                  background: "linear-gradient(90deg,#ffb347,#ffd479)",
                },
              }}
            />
          </Box>
          <Button
            variant="contained"
            color="warning"
            sx={{ mt: 2, fontWeight: 700 }}
            disabled={!selectedUnlocked || !selectedCanAfford}
            onClick={() => handleActivate(selectedDefinition.key)}
          >
            {selectedRuntime.isActive
              ? "In Progress"
              : !selectedUnlocked
                ? `Locked (${getUnlockDescription(selectedDefinition.unlock)})`
                : selectedCanAfford
                  ? `Begin Level ${selectedRuntime.level + 1}`
                  : `Earn ${formatNumber(selectedGoldTarget)} Gold`}
          </Button>
        </Box>

        <Box sx={questListCardSx}>
          <Typography variant="overline" sx={{ letterSpacing: 1.6, color: "rgba(255,255,255,0.65)" }}>
            Quest Library
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
            {questCards.map((quest) => {
              const { definition, runtime, unlocked, goldTarget, hasGold, goldProgress, timerProgress, timeRemaining } = quest;
              const selected = definition.key === selectedQuestKey;
              return (
                <Box
                  key={definition.key}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectQuest(definition.key)}
                  onKeyUp={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectQuest(definition.key);
                    }
                  }}
                  sx={getQuestRowSx(selected)}
                >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.85 }}>
                    <Box sx={getQuestSelectorRingSx(selected)}>
                      <Box sx={getQuestSelectorDotSx(selected)} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 600 }}>{definition.name}</Typography>
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.65)" }}>
                        {definition.topic}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {!unlocked && (
                        <Typography variant="caption" sx={{ color: "rgba(255,120,120,0.9)", fontWeight: 600 }}>
                          Locked
                        </Typography>
                      )}
                      {runtime.isActive && (
                        <Typography variant="caption" sx={{ color: "rgba(86,220,255,0.9)", fontWeight: 600 }}>
                          Timer {formatTimer(timeRemaining)}
                        </Typography>
                      )}
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        Lv. {runtime.level}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.75)" }}>
                    Unlock: {getUnlockDescription(definition.unlock)}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={goldProgress * 100}
                    sx={{
                      height: 8,
                      borderRadius: 999,
                      bgcolor: "rgba(255,255,255,0.08)",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: 999,
                        background: "linear-gradient(90deg,#ffb347,#ffd479)",
                      },
                    }}
                  />
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)" }}>
                    {formatNumber(currentGold)} / {formatNumber(goldTarget)} gold
                  </Typography>
                  {runtime.isActive && (
                    <LinearProgress
                      variant="determinate"
                      value={timerProgress * 100}
                      sx={{
                        mt: 0.5,
                        height: 6,
                        borderRadius: 999,
                        bgcolor: "rgba(255,255,255,0.08)",
                        "& .MuiLinearProgress-bar": {
                          borderRadius: 999,
                          background: "linear-gradient(90deg,#54d2ff,#8678ff)",
                        },
                      }}
                    />
                  )}
                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 0.5, alignItems: "center" }}>
                    {selected && (
                      <Typography variant="caption" sx={{ color: "rgba(110,200,255,0.9)", fontWeight: 600 }}>
                        Tracking
                      </Typography>
                    )}
                    <Button
                      variant="contained"
                      size="small"
                      color="warning"
                      disabled={!unlocked || !hasGold}
                      onClick={() => handleActivate(definition.key)}
                    >
                      {runtime.isActive
                        ? "Running"
                        : !unlocked
                          ? "Locked"
                          : hasGold
                            ? runtime.level === 0
                              ? "Start"
                              : "Level Up"
                            : `Earn ${formatNumber(goldTarget)}g`}
                    </Button>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box sx={cardBaseSx}>
          <Typography variant="overline" sx={{ letterSpacing: 1.2, color: "rgba(255,255,255,0.65)" }}>
            Study Notes
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>
              Unlock Condition
            </Typography>
            <Typography sx={{ fontWeight: 600 }}>{getUnlockDescription(selectedDefinition.unlock)}</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)", textTransform: "uppercase", pt: 1 }}>
              Next Gold Threshold
            </Typography>
            <Typography sx={{ fontWeight: 600 }}>{formatNumber(selectedGoldTarget)} gold</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)", textTransform: "uppercase", pt: 1 }}>
              Active Quest
            </Typography>
            <Typography sx={{ fontWeight: 600 }}>
              {activeQuestKey ? QUEST_DEFINITION_MAP[activeQuestKey].name : "None"}
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)", textTransform: "uppercase", pt: 1 }}>
              Tier Depth
            </Typography>
            <Typography sx={{ fontWeight: 600 }}>Tier {currentTier}</Typography>
          </Box>
          <Typography sx={{ mt: "auto", color: "rgba(255,255,255,0.65)", fontStyle: "italic" }}>
            {selectedDefinition.flavor}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
