const RAWG_BASE = "https://api.rawg.io/api/games";

const GAME_SLUGS = [
  "black-myth-wukong",        // 黑神话：悟空
  "death-stranding",          // 死亡搁浅
  "ghost-of-tsushima",        // 对马岛之魂
  "the-witcher-3-wild-hunt",  // 巫师 3
  "hollow-knight",            // 空洞骑士
  "cyberpunk-2077",           // 赛博朋克 2077
] as const;

export async function getGames(searchQuery?: string): Promise<any[]> {
  const key = process.env.NEXT_PUBLIC_RAWG_API_KEY;
  if (!key) {
    throw new Error("NEXT_PUBLIC_RAWG_API_KEY is not set");
  }

  if (searchQuery?.trim()) {
    const url = new URL(RAWG_BASE);
    url.searchParams.set("key", key);
    url.searchParams.set("search", searchQuery.trim());
    url.searchParams.set("page_size", "9");
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`RAWG API request failed: ${response.status} ${response.statusText}`);
    }
    const data = (await response.json()) as { results?: any[] };
    return data?.results ?? [];
  }

  // 默认：请求 6 个指定推荐游戏
  const results = await Promise.all(
    GAME_SLUGS.map(async (slug) => {
      try {
        const url = `${RAWG_BASE}/${slug}?key=${encodeURIComponent(key)}`;
        const response = await fetch(url);
        if (!response.ok) return null;
        return response.json();
      } catch {
        return null;
      }
    })
  );

  return results.filter((item): item is NonNullable<typeof item> => item != null);
}

export async function getGameDetails(slug: string): Promise<any | null> {
  const key = process.env.NEXT_PUBLIC_RAWG_API_KEY;
  if (!key) {
    throw new Error("NEXT_PUBLIC_RAWG_API_KEY is not set");
  }

  try {
    const detailsUrl = `${RAWG_BASE}/${encodeURIComponent(slug)}?key=${encodeURIComponent(key)}`;
    const moviesUrl = `${RAWG_BASE}/${encodeURIComponent(slug)}/movies?key=${encodeURIComponent(key)}`;

    const [detailsRes, moviesRes] = await Promise.all([
      fetch(detailsUrl),
      fetch(moviesUrl),
    ]);

    if (!detailsRes.ok || !moviesRes.ok) return null;

    const details = (await detailsRes.json()) as any;
    const moviesData = (await moviesRes.json()) as { results?: any[] };
    details.movies = moviesData?.results ?? [];

    // Artificial injection for demo purposes
    if (slug === "cyberpunk-2077") {
      // Ultimate Edition Trailer
      details.clip = {
        clip: "https://video.cloudflare.steamstatic.com/store_trailers/257082775/movie480.mp4",
      };
    }
    if (slug === "black-myth-wukong") {
      // Official Launch Trailer
      details.clip = {
        clip: "https://video.cloudflare.steamstatic.com/store_trailers/257048125/movie480.mp4",
      };
    }
    if (slug === "the-witcher-3-wild-hunt") {
      // Keep the working one
      details.clip = {
        clip: "https://video.cloudflare.steamstatic.com/store_trailers/256658589/movie480.mp4",
      };
    }

    return details;
  } catch {
    return null;
  }
}
