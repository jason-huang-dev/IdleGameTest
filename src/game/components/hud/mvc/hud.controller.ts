import { useEffect, useMemo, useRef, useState } from "react";
import type { ModalKey } from "../types";
import {
  DEFAULT_QUEST_KEY,
  QUEST_DEFINITION_MAP,
  createInitialQuestState,
  type QuestKey,
  type QuestRuntimeState,
  type QuestState,
} from "../panels/quests.config";

export function useHudController() {
  const [activeModal, setActiveModal] = useState<ModalKey>(null);
  const [selectedQuestKey, setSelectedQuestKey] = useState<QuestKey>(DEFAULT_QUEST_KEY);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [questState, setQuestState] = useState<QuestState>(() => createInitialQuestState());

  const activeQuestKey = useMemo(() => {
    const entry = (Object.entries(questState) as [QuestKey, QuestRuntimeState][]).find(([, runtime]) => runtime.isActive);
    return entry?.[0] ?? null;
  }, [questState]);

  useEffect(() => {
    if (!activeModal) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || !modalRef.current) return;
      if (modalRef.current.contains(target)) return;
      if (target.closest("[data-modal-toggle='true']")) return;
      setActiveModal(null);
    };
    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [activeModal]);

  const toggleModal = (key: ModalKey) => {
    setActiveModal((prev) => (prev === key ? null : key));
  };

  const handleActivateQuest = (key: QuestKey) => {
    setQuestState((prev) => {
      const next: QuestState = {} as QuestState;
      (Object.entries(prev) as [QuestKey, QuestRuntimeState][]).forEach(([questKey, runtime]) => {
        if (questKey === key) {
          const shouldActivate = !runtime.isActive;
          next[questKey] = shouldActivate
            ? { ...runtime, isActive: true, elapsed: 0 }
            : { ...runtime, isActive: false };
        } else if (runtime.isActive) {
          next[questKey] = { ...runtime, isActive: false, elapsed: 0 };
        } else {
          next[questKey] = runtime;
        }
      });
      return next;
    });
  };

  useEffect(() => {
    if (!activeQuestKey) return;
    const definition = QUEST_DEFINITION_MAP[activeQuestKey];
    if (!definition) return;

    let frameId: number | null = null;
    let lastTimestamp: number | null = null;

    const tick = (timestamp: number) => {
      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
        frameId = window.requestAnimationFrame(tick);
        return;
      }

      const deltaSeconds = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;
      let questFinished = false;

      setQuestState((prev) => {
        const current = prev[activeQuestKey];
        if (!current || !current.isActive) {
          questFinished = true;
          return prev;
        }
        const nextElapsed = Math.min(definition.durationSec, current.elapsed + deltaSeconds);
        if (nextElapsed >= definition.durationSec) {
          questFinished = true;
          return {
            ...prev,
            [activeQuestKey]: {
              level: current.level + 1,
              elapsed: 0,
              isActive: false,
            },
          };
        }
        return {
          ...prev,
          [activeQuestKey]: {
            ...current,
            elapsed: nextElapsed,
          },
        };
      });

      if (questFinished) {
        return;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [activeQuestKey]);

  return {
    modalRef,
    activeModal,
    toggleModal,
    selectedQuestKey,
    handleSelectQuest: setSelectedQuestKey,
    questState,
    activeQuestKey,
    handleActivateQuest,
  };
}
