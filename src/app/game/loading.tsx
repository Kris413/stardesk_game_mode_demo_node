export default function GameDetailLoading() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="p-4 sm:p-6">
          <div className="h-8 w-24 bg-zinc-800 animate-pulse rounded" />
        </div>

        <div className="flex-1 px-4 sm:px-6 pb-12 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 lg:gap-12">
            {/* 左侧：海报骨架 */}
            <div className="lg:col-span-1 flex justify-center lg:block">
              <div className="w-full max-w-sm aspect-[2/3] bg-zinc-800 animate-pulse rounded-xl" />
            </div>

            {/* 右侧：标题、信息、简介骨架 */}
            <div className="lg:col-span-1 flex flex-col">
              <div className="h-12 w-3/4 bg-zinc-800 animate-pulse rounded" />
              <div className="h-6 w-1/3 bg-zinc-800 animate-pulse rounded mt-4" />
              <div className="h-32 w-full bg-zinc-800 animate-pulse rounded mt-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
