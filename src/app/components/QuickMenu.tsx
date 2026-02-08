"use client";

import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { useEffect } from "react";
import { useSettings } from "@/src/context/SettingsContext";
import type { Resolution } from "@/src/context/SettingsContext";

const RESOLUTIONS: Resolution[] = ["4K", "2K", "1080p", "720p"];

export default function QuickMenu() {
  const {
    resolution,
    setResolution,
    showHud,
    toggleHud,
    isMenuOpen,
    toggleMenu,
    inputMode,
  } = useSettings();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "m" || e.key === "M" || e.key === "Tab") {
        e.preventDefault();
        toggleMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleMenu]);

  return (
    <div
      className={`fixed right-0 top-0 z-50 h-full w-80 bg-zinc-900/95 backdrop-blur-xl border-l border-white/10 transition-transform duration-300 ease-out ${
        isMenuOpen ? "translate-x-0" : "translate-x-full"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="StarDesk Settings"
    >
      <div className="flex flex-col h-full pt-6 px-5 pb-6">
        {/* Header: 标题 + 用户头像 */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-semibold text-white">
            StarDesk Settings
          </h2>
          <SignedIn>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="p-1.5 rounded-lg bg-white/10 text-gray-400 hover:bg-white/20 transition-colors">
                <span className="text-xs">Login</span>
              </button>
            </SignInButton>
          </SignedOut>
        </div>

        {/* Stream Quality */}
        <div className="mb-6">
          <p className="text-sm text-gray-400 mb-2">Stream Quality</p>
          <div className="flex flex-wrap gap-2">
            {RESOLUTIONS.map((res) => (
              <button
                key={res}
                type="button"
                onClick={() => setResolution(res)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  resolution === res
                    ? "bg-green-600 text-white"
                    : "bg-white/10 text-gray-300 hover:bg-white/20"
                }`}
              >
                {res}
              </button>
            ))}
          </div>
        </div>

        {/* Overlay: Toggle HUD */}
        <div className="mb-6">
          <p className="text-sm text-gray-400 mb-2">Overlay</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleHud}
              role="switch"
              aria-checked={showHud}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                showHud ? "bg-green-600" : "bg-white/20"
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  showHud ? "left-0 translate-x-8" : "left-0 translate-x-0.5"
                }`}
              />
            </button>
            <span className="text-sm text-gray-300">
              {showHud ? "HUD On" : "HUD Off"}
            </span>
          </div>
        </div>

        {/* Game Mode (纯展示) */}
        <div className="mb-6">
          <p className="text-sm text-gray-400 mb-2">Game Mode</p>
          <p className="text-sm text-white font-mono">{inputMode}</p>
        </div>

        {/* Account 区域保留在底部，未登录时显示登录按钮 */}
        <div className="mt-auto pt-4 border-t border-white/10">
          <p className="text-sm text-gray-400 mb-2">Account</p>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-3 py-2 rounded-lg text-sm font-medium bg-white/10 text-gray-300 hover:bg-white/20 transition-colors">
                Login
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <span className="text-sm text-gray-400">Signed in with Clerk</span>
          </SignedIn>
        </div>
      </div>
    </div>
  );
}
