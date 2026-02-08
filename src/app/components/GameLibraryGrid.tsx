"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// 根据窗口宽度计算当前列数（与 Tailwind sm/lg/xl 断点对齐）
function getColumns(): number {
  if (typeof window === "undefined") return 3;
  const w = window.innerWidth;
  if (w < 640) return 1;
  if (w < 1024) return 2;
  if (w < 1280) return 3;
  return 4;
}

export default function GameLibraryGrid({ games }: { games: any[] }) {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [columns, setColumns] = useState(3);
  const count = games.length;
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const update = () => setColumns(getColumns());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setSelectedIndex((i) => (count > 0 && i >= count ? 0 : i));
  }, [count]);

  useEffect(() => {
    cardRefs.current[selectedIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (count === 0) return;
      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          setSelectedIndex((i) => (i + 1) % count);
          break;
        case "ArrowLeft":
          e.preventDefault();
          setSelectedIndex((i) => (i - 1 + count) % count);
          break;
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((i) => Math.min(i + columns, count - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((i) => Math.max(i - columns, 0));
          break;
        case "Enter":
          e.preventDefault();
          const game = games[selectedIndex];
          if (game?.slug) router.push(`/game/${game.slug}`);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [count, selectedIndex, games, router, columns]);

  if (count === 0) {
    return (
      <section className="p-4 lg:p-12 pb-16">
        <div className="container mx-auto max-w-7xl">
          <p className="text-gray-400 text-center py-12">No games found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="p-4 lg:p-12 pb-16">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {games.map((game, index) => {
            const ratingText =
              typeof game.rating === "number" && game.rating > 0
                ? Number(game.rating).toFixed(1)
                : null;
            const releasedText = game.released
              ? (() => {
                  const [y, m, d] = String(game.released).split("-");
                  return `${y}年${m}月${d}日`;
                })()
              : "待定";
            const isSelected = index === selectedIndex;

            return (
              <Link
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                key={game.id}
                href={`/game/${game.slug}`}
                className={`
                  group bg-gray-900/90 rounded-lg overflow-hidden border border-white/10
                  transition-all duration-300 ease-out cursor-pointer flex flex-col h-full
                  hover:bg-gray-800/90 hover:border-green-400/50
                  ${isSelected
                    ? "ring-4 ring-green-500 scale-105 shadow-[0_0_30px_rgba(34,197,94,0.6)] z-10 border-green-400/50"
                    : ""
                  }
                `}
              >
                <div className="aspect-video bg-gray-800 w-full relative overflow-hidden rounded-xl">
                  {game.background_image ? (
                    <Image
                      src={game.background_image}
                      alt={game.name}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : null}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/50 backdrop-blur-sm border border-emerald-500/30">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                    </span>
                    <span className="text-xs text-emerald-400 font-medium">Ready</span>
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1 min-h-0">
                  <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {game.name}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-400 mt-auto">
                    <span className="flex items-center gap-1">
                      {ratingText != null && (
                        <>
                          <span className="text-yellow-400">⭐</span>
                          <span>{ratingText}</span>
                        </>
                      )}
                      {ratingText == null && <span>—</span>}
                    </span>
                    <span>{releasedText}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="text-center text-gray-500 text-sm mt-8">
          Press Arrow Keys to Navigate • Enter to Select
        </p>
      </div>
    </section>
  );
}
