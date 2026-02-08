"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import LaunchButton, { type LaunchButtonRef } from "./LaunchButton";

function formatReleased(released: string | null | undefined): string {
  if (!released) return "待定";
  const [y, m, d] = String(released).split("-");
  return `${y}年${m}月${d}日`;
}

type FocusState = "launch" | "back";

type GameDetailViewProps = {
  game: {
    name: string;
    rating?: number | null;
    released?: string | null;
    description_raw?: string | null;
    description?: string | null;
    tags?: Array<{ id?: number; name?: string; slug?: string }>;
    playtime?: number | null;
    background_image?: string | null;
    clip?: { clip?: string } | null;
    movies?: Array<{ data?: { max?: string; 480?: string } }> | null;
  };
  gameId?: string;
};

function getVideoUrl(game: GameDetailViewProps["game"]): string | null {
  if (game.clip?.clip && typeof game.clip.clip === "string") return game.clip.clip;
  if (Array.isArray(game.movies) && game.movies.length > 0) {
    const data = game.movies[0]?.data;
    if (data) {
      const url = data.max ?? (typeof data[480] === "string" ? data[480] : null);
      return url ?? null;
    }
  }
  return null;
}

export default function GameDetailView({ game, gameId }: GameDetailViewProps) {
  const router = useRouter();
  const [focusState, setFocusState] = useState<FocusState>("launch");
  const launchButtonRef = useRef<LaunchButtonRef>(null);

  const goHome = useCallback(() => {
    router.push("/");
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "ArrowDown":
        case "ArrowLeft":
        case "ArrowRight":
          e.preventDefault();
          setFocusState((prev) => (prev === "launch" ? "back" : "launch"));
          break;
        case "Enter":
          e.preventDefault();
          if (focusState === "launch") {
            launchButtonRef.current?.triggerLaunch();
          } else {
            goHome();
          }
          break;
        case "Escape":
          e.preventDefault();
          goHome();
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusState, goHome]);

  const description =
    typeof game.description_raw === "string"
      ? game.description_raw
      : typeof game.description === "string"
        ? game.description.replace(/<[^>]+>/g, "").trim()
        : "";
  const ratingText =
    typeof game.rating === "number" && game.rating > 0
      ? Number(game.rating).toFixed(1)
      : null;

  const videoUrl = getVideoUrl(game);

  return (
    <div className="min-h-screen text-white overflow-x-hidden">
      {/* 背景层：全部在 View 内，保证 Client 交互一致 */}
      <div className="fixed inset-0 z-[-10]">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="object-cover w-full h-full opacity-60"
          />
        ) : game.background_image ? (
          <img
            src={game.background_image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full bg-gray-900" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"
          aria-hidden
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="p-4 sm:p-6">
        <button
          type="button"
          onClick={goHome}
          className={`inline-flex items-center text-gray-300 hover:text-white transition-colors rounded px-2 py-1 -ml-2 ${focusState === "back" ? "ring-2 ring-white" : ""}`}
        >
          ← 返回首页
        </button>
        </div>

        <div className="flex-1 px-4 sm:px-6 pb-12 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 lg:gap-12">
          {/* 左侧：封面；手机限制高度，桌面保持竖版比例 */}
          <div className="lg:col-span-1 flex justify-center lg:block">
            <div className="relative w-full max-h-[50vh] aspect-video lg:aspect-[3/4] lg:max-h-none lg:max-w-[400px] rounded-xl overflow-hidden shadow-2xl">
              {game.background_image ? (
                <Image
                  src={game.background_image}
                  alt={game.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-gray-800" />
              )}
            </div>
          </div>

          {/* 右侧：标题、评分、时长、启动按钮、简介 */}
          <div className="lg:col-span-1 flex flex-col">
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
              {game.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-6">
              {ratingText != null && (
                <span className="flex items-center gap-1">
                  <span className="text-yellow-400">⭐</span>
                  <span>{ratingText}</span>
                </span>
              )}
              {typeof game.playtime === "number" && game.playtime > 0 && (
                <span>⏱ {game.playtime}h</span>
              )}
              <span>{formatReleased(game.released)}</span>
            </div>

            <div className="mb-8">
              <LaunchButton
                ref={launchButtonRef}
                gameName={game.name}
                backgroundImage={game.background_image}
                highlight={focusState === "launch"}
              />
            </div>

            {description ? (
              <p className="text-gray-300 leading-relaxed line-clamp-6">
                {description}
              </p>
            ) : null}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
