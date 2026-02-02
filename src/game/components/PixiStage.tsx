import { useEffect, useRef } from "react";
import { createWizardIdleApp } from "../wizardIdle/createWizardIdleApp";
import type { WizardIdlePixiHandle, WizardIdleState } from "../wizardIdle/types";

type Props = {
  state: WizardIdleState;
  onCast: () => void;
  castRate: number; // casts/sec
  onWraithPositionChange?: (positions: Record<string, { x: number; y: number } | null>) => void;
};

export default function PixiStage({ state, onCast, castRate, onWraithPositionChange }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<WizardIdlePixiHandle | null>(null);
  const latestState = useRef<WizardIdleState>(state);

  useEffect(() => {
    latestState.current = state;
    handleRef.current?.setState(state);
  }, [state]);

  useEffect(() => {
    let mounted = true;

    (async () => {
      if (!ref.current) return;
      const handle = await createWizardIdleApp(ref.current, {
        onWraithPositionChange,
      });
      if (!mounted) {
        handle.destroy();
        return;
      }
      handle.setOnCast(onCast);
      handle.setState(latestState.current);
      handleRef.current = handle;
    })();

    return () => {
      mounted = false;
      handleRef.current?.destroy();
      handleRef.current = null;
    };
  }, [onCast, onWraithPositionChange]);

  // Idle auto-cast loop
  useEffect(() => {
    if (castRate <= 0) return;
    const intervalMs = Math.max(50, Math.floor(1000 / castRate));
    const id = window.setInterval(() => {
      handleRef.current?.castOnce();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [castRate]);

  return <div ref={ref} style={{ width: "100%", height: "100%" }} />;
}
