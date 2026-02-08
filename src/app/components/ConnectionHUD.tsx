"use client";

import { useEffect, useState } from "react";
import { useSettings } from "@/src/context/SettingsContext";

function randomPing() {
  return 12 + Math.floor(Math.random() * 4); // 12–15
}

export default function ConnectionHUD() {
  const { resolution, bitrate, showHud } = useSettings();
  const [ping, setPing] = useState(() => randomPing());

  useEffect(() => {
    const id = setInterval(() => setPing(randomPing()), 2000);
    return () => clearInterval(id);
  }, []);

  if (!showHud) return null;

  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-black/50 backdrop-blur-md rounded-full px-4 py-1 flex items-center gap-4 border border-white/10 text-xs font-mono text-green-400"
      role="status"
      aria-label="Connection status"
    >
      {/* 闪烁绿色状态点 */}
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
      </span>

      <span>Ping: {ping}ms</span>
      <span>Bitrate: {bitrate} Mbps</span>
      <span>Resolution: {resolution} • 60FPS</span>
    </div>
  );
}
