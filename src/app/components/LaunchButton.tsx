"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

const LAUNCH_STEP_TEXTS = [
  "Initializing StarDesk Runtime...",
  "Handshaking with Remote GPU (RTX 4090)...",
  "Allocating Video Buffer...",
  "Audio Stream: Connected",
  "Video Stream: Ready",
];

const STEP_INTERVAL_MS = 800;

type Status = "idle" | "launching";

export type LaunchButtonRef = { triggerLaunch: () => void };

const LaunchButton = forwardRef<
  LaunchButtonRef,
  {
    gameName?: string;
    backgroundImage?: string | null;
    className?: string;
    highlight?: boolean;
  }
>(function LaunchButton(
  { gameName = "Game", backgroundImage, className = "", highlight = false },
  ref
) {
  const [status, setStatus] = useState<Status>("idle");
  const [launchSteps, setLaunchSteps] = useState<string[]>([]);
  const [stepPhase, setStepPhase] = useState<"steps" | "launched">("steps");

  const triggerLaunch = () => {
    if (status !== "idle") return;
    setStatus("launching");
    setLaunchSteps([]);
    setStepPhase("steps");
    setLaunchSteps([LAUNCH_STEP_TEXTS[0]]);
  };

  useImperativeHandle(ref, () => ({ triggerLaunch }), [status]);

  useEffect(() => {
    if (status !== "launching" || stepPhase !== "steps") return;
    if (launchSteps.length >= LAUNCH_STEP_TEXTS.length) {
      setStepPhase("launched");
      window.alert(`Stream connection established for ${gameName}`);
      return;
    }
    const t = setTimeout(() => {
      setLaunchSteps((prev) => [...prev, LAUNCH_STEP_TEXTS[prev.length]]);
    }, STEP_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [status, stepPhase, launchSteps.length]);

  const currentStepText =
    launchSteps.length > 0 ? launchSteps[launchSteps.length - 1] : "";
  const showOverlay = status !== "idle";

  return (
    <>
      <button
        type="button"
        onClick={triggerLaunch}
        disabled={status !== "idle"}
        className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-lg font-semibold min-w-[240px] bg-blue-600 hover:bg-blue-500 text-white transition-all disabled:opacity-80 disabled:cursor-not-allowed ${className} ${highlight ? "ring-2 ring-green-400 ring-offset-2 ring-offset-black shadow-[0_0_20px_rgba(34,197,94,0.4)]" : ""}`}
      >
        🚀 Launch on StarDesk
      </button>

      {showOverlay && (
        <div
          className="fixed inset-0 z-[100] bg-black"
          role="dialog"
          aria-modal="true"
          aria-label="Launching game"
        >
          {/* 模糊背景：有图用图，否则深灰 */}
          <div className="absolute inset-0">
            {backgroundImage ? (
              <div
                className="absolute inset-0 bg-cover bg-center scale-105"
                style={{
                  backgroundImage: `url(${backgroundImage})`,
                  filter: "blur(24px)",
                }}
              />
            ) : (
              <div className="absolute inset-0 bg-gray-900" />
            )}
            <div className="absolute inset-0 bg-black/70" />
          </div>

          {/* 中心内容 */}
          <div className="relative flex flex-col items-center justify-center min-h-full gap-8 px-4">
            {stepPhase === "steps" && (
              <>
                <div
                  className="w-14 h-14 border-4 border-green-500/50 border-t-green-400 rounded-full animate-spin"
                  aria-hidden
                />
                <p className="text-white text-lg font-mono text-center max-w-md">
                  {currentStepText}
                </p>
              </>
            )}
            {stepPhase === "launched" && (
              <p className="text-green-400 text-4xl sm:text-5xl font-bold tracking-wider text-center">
                GAME LAUNCHED
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
});

export default LaunchButton;
