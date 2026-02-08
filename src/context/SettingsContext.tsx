"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type Resolution = "720p" | "1080p" | "2K" | "4K";

const RESOLUTION_BITRATE: Record<Resolution, number> = {
  "720p": 10,
  "1080p": 20,
  "2K": 35,
  "4K": 50,
};

export type InputMode = "Keyboard" | "Gamepad";

type SettingsState = {
  resolution: Resolution;
  bitrate: number;
  showHud: boolean;
  isMenuOpen: boolean;
  inputMode: InputMode;
};

type SettingsContextValue = SettingsState & {
  setResolution: (resolution: Resolution) => void;
  setBitrate: (bitrate: number) => void;
  toggleHud: () => void;
  toggleMenu: () => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [resolution, setResolutionState] = useState<Resolution>("4K");
  const [bitrate, setBitrateState] = useState<number>(50);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [inputMode] = useState<InputMode>("Keyboard");

  const setResolution = useCallback((next: Resolution) => {
    setResolutionState(next);
    setBitrateState(RESOLUTION_BITRATE[next]);
  }, []);

  const setBitrate = useCallback((next: number) => {
    setBitrateState(next);
  }, []);

  const toggleHud = useCallback(() => {
    setShowHud((prev) => !prev);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const value = useMemo<SettingsContextValue>(
    () => ({
      resolution,
      bitrate,
      showHud,
      isMenuOpen,
      inputMode,
      setResolution,
      setBitrate,
      toggleHud,
      toggleMenu,
    }),
    [resolution, bitrate, showHud, isMenuOpen, inputMode, setResolution, setBitrate, toggleHud, toggleMenu]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (ctx == null) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return ctx;
}
