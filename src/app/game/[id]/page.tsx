import Link from "next/link";
import GameDetailView from "@/src/app/components/GameDetailView";
import { getGameDetails } from "@/src/app/utils";

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const game = await getGameDetails(id);

  if (!game) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-xl text-gray-300">未找到游戏</p>
        <Link
          href="/"
          className="text-purple-400 hover:text-purple-300 underline"
        >
          返回首页
        </Link>
      </div>
    );
  }

  return <GameDetailView game={game} gameId={id} />;
}
