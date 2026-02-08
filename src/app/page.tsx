import GameLibraryGrid from "./components/GameLibraryGrid";
import Search from "./components/Search";
import { getGames } from "./utils";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const params = await searchParams;
  const games = await getGames(params?.search);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* 顶部导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-xl font-bold text-white">
              GameLib
            </div>
            <span className="text-xs text-gray-500">Press M for menu</span>
          </div>
        </div>
      </nav>

      {/* Hero 区域 */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          {/* 连接状态 Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>StarDesk Connected - 14ms</span>
          </div>
          {/* 大标题 */}
          <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            My Library
          </h1>

          {/* 搜索框 */}
          <Search />
        </div>
      </section>

      {/* 游戏网格（支持键盘/手柄导航） */}
      <GameLibraryGrid games={games} />
    </div>
  );
}
