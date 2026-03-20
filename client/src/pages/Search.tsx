import { useState, useMemo, useEffect } from "react";
import { useLocation } from "wouter";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { PostCard } from "@/components/PostCard";
import { searchPosts } from "@/data/posts";
import { nations } from "@/data/nations";
import { getAllGames } from "@/data/games";
import { useLanguage } from "@/store/languageStore";

const NBA = (id: string) => `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`;
const NHL = (team: string, id: string) =>
  `https://assets.nhle.com/mugs/nhl/20242025/${team}/${id}.png`;

const recentSearches = [
  { id: "r1", query: "Caniacs Nation", type: "nation", href: "/nation/caniac-nation" },
  { id: "r2", query: "LeBron James", type: "person", avatar: NBA("2544"), href: "#" },
  { id: "r3", query: "Sebastian Aho", type: "person", avatar: NHL("CAR", "8478427"), href: "#" },
  { id: "r4", query: "#LetsGoCanes", type: "hashtag", href: "/" },
];

const suggestedPeople = [
  { id: "s1", name: "LeBron James", subtitle: "Laker Nation · 4.2M followers", avatar: NBA("2544"), href: "#", verified: true },
  { id: "s2", name: "Stephen Curry", subtitle: "Warrior Nation · 3.8M followers", avatar: NBA("201939"), href: "#", verified: true },
  { id: "s3", name: "Sebastian Aho", subtitle: "Caniacs Nation · 1.2M followers", avatar: NHL("CAR", "8478427"), href: "#", verified: true },
  { id: "s4", name: "Andrei Svechnikov", subtitle: "Caniacs Nation · 980K followers", avatar: NHL("CAR", "8480830"), href: "#", verified: true },
];

const suggestedNations = [
  { id: "n1", name: "Caniacs Nation", subtitle: "NHL · 8.2K members", href: "/nation/caniac-nation", img: "/figmaAssets/image-3-1.png" },
  { id: "n2", name: "Laker Nation", subtitle: "NBA · 24.1K members", href: "/nation/laker-nation", img: "/figmaAssets/-imageurl-11.png" },
  { id: "n3", name: "Duke Basketball Nation", subtitle: "ACC · 12.1K members", href: "/nation/duke-basketball-nation", img: "/figmaAssets/-imageurl-5.png" },
];

const trending = [
  { tag: "#LetsGoCanes",  posts: "14.2K posts" },
  { tag: "#LakeShow",     posts: "31.8K posts" },
  { tag: "#DubNation",    posts: "9.4K posts"  },
  { tag: "#GoPackGo",     posts: "6.7K posts"  },
  { tag: "#MarchMadness", posts: "88.3K posts" },
  { tag: "#NHLPlayoffs",  posts: "22.1K posts" },
];

type FilterType = "All" | "Posts" | "Videos" | "People" | "Nations" | "Games";
const FILTER_OPTIONS: FilterType[] = ["All", "Posts", "Videos", "People", "Nations", "Games"];

function SearchContent({ hideInput = false }: { hideInput?: boolean }) {
  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const [query, setQuery] = useState<string>(() => {
    try { return new URLSearchParams(window.location.search).get("q") ?? ""; } catch { return ""; }
  });
  const [recentList, setRecentList] = useState(recentSearches);
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  useEffect(() => {
    const handleUrlChange = () => {
      try {
        const q = new URLSearchParams(window.location.search).get("q") ?? "";
        setQuery(q);
      } catch {}
    };
    window.addEventListener("popstate", handleUrlChange);
    return () => window.removeEventListener("popstate", handleUrlChange);
  }, []);

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("q") ?? "";
      if (q !== query) setQuery(q);
    } catch {}
  });

  const removeRecent = (id: string) => setRecentList((prev) => prev.filter((r) => r.id !== id));

  const filteredPeople = query.length > 0
    ? suggestedPeople.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    : null;

  const matchedPosts = useMemo(() => searchPosts(query), [query]);

  const videoPosts = useMemo(() => matchedPosts.filter((p) => !!p.video), [matchedPosts]);

  const matchedNations = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return nations.filter((n) =>
      n.name.toLowerCase().includes(q) ||
      n.shortName.toLowerCase().includes(q) ||
      n.league.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const matchedGames = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return getAllGames().filter((g) =>
      g.homeTeam.name.toLowerCase().includes(q) ||
      g.awayTeam.name.toLowerCase().includes(q) ||
      g.homeTeam.abbreviation.toLowerCase().includes(q) ||
      g.awayTeam.abbreviation.toLowerCase().includes(q) ||
      g.league.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const filtered = filteredPeople;

  const showPosts = activeFilter === "All" || activeFilter === "Posts";
  const showVideos = activeFilter === "All" || activeFilter === "Videos";
  const showPeople = activeFilter === "All" || activeFilter === "People";
  const showNations = activeFilter === "All" || activeFilter === "Nations";
  const showGames = activeFilter === "All" || activeFilter === "Games";

  const hasAnyResults =
    (showPosts && matchedPosts.length > 0) ||
    (showVideos && videoPosts.length > 0) ||
    (showPeople && filtered && filtered.length > 0) ||
    (showNations && matchedNations.length > 0) ||
    (showGames && matchedGames.length > 0);

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {!hideInput && (
        <div className="flex-shrink-0 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950">
          <div className="flex items-center gap-2 px-3 h-10 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700">
            <i className="fa-solid fa-magnifying-glass text-[13px] text-neutral-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search_placeholder")}
              className="flex-1 bg-transparent text-[14px] text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 outline-none"
            />
            {query.length > 0 && (
              <button onClick={() => setQuery("")} className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300">
                <i className="fa-solid fa-xmark text-[12px]" />
              </button>
            )}
          </div>
        </div>
      )}

      {query.length > 0 && (
        <>
          <div className="flex-shrink-0 px-4 py-2 border-b border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              {FILTER_OPTIONS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  data-testid={`filter-${f.toLowerCase()}`}
                  className={`flex-shrink-0 text-[12px] font-bold px-3 py-1.5 rounded-full transition-colors ${
                    activeFilter === f
                      ? "bg-red-600 text-white"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col bg-white dark:bg-neutral-950">
            {showPosts && matchedPosts.length > 0 && (
              <>
                <div className="px-4 pt-3 pb-1">
                  <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                    style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                    Posts
                  </span>
                </div>
                {matchedPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    postId={post.id}
                    avatarSrc={post.avatar}
                    avatarAlt={post.name}
                    avatarFallback={post.name.slice(0, 2).toUpperCase()}
                    name={post.name}
                    verified={post.verified}
                    community={post.community}
                    timestamp={post.time}
                    body={post.text}
                    imageSrc={post.image}
                    aspectRatio={post.aspectRatio}
                    videoSrc={post.video}
                    likesCount={post.likes}
                    commentsCount={post.comments}
                    sharesCount={post.shares}
                  />
                ))}
              </>
            )}

            {showVideos && activeFilter === "Videos" && videoPosts.length > 0 && (
              <>
                <div className="px-4 pt-3 pb-1">
                  <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                    style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                    Videos
                  </span>
                </div>
                {videoPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    postId={post.id}
                    avatarSrc={post.avatar}
                    avatarAlt={post.name}
                    avatarFallback={post.name.slice(0, 2).toUpperCase()}
                    name={post.name}
                    verified={post.verified}
                    community={post.community}
                    timestamp={post.time}
                    body={post.text}
                    videoSrc={post.video}
                    likesCount={post.likes}
                    commentsCount={post.comments}
                    sharesCount={post.shares}
                  />
                ))}
              </>
            )}

            {showPeople && filtered && filtered.length > 0 && (
              <>
                <div className="px-4 pt-3 pb-1">
                  <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                    style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                    People
                  </span>
                </div>
                {filtered.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => p.href !== "#" && navigate(p.href)}
                    role="button"
                    className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                  >
                    <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800 flex-shrink-0"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${p.id}`; }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-[14px] font-semibold text-neutral-900 dark:text-white">{p.name}</span>
                        {p.verified && <i className="fa-solid fa-circle-check text-[11px] text-red-600" />}
                      </div>
                      <p className="text-[12px] text-neutral-400 dark:text-neutral-500 truncate">{p.subtitle}</p>
                    </div>
                    <i className="fa-solid fa-chevron-right text-[11px] text-neutral-300 dark:text-neutral-600" />
                  </div>
                ))}
              </>
            )}

            {showNations && matchedNations.length > 0 && (
              <>
                <div className="px-4 pt-3 pb-1">
                  <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                    style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                    Nations
                  </span>
                </div>
                {matchedNations.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => navigate(`/nation/${n.id}`)}
                    role="button"
                    className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 flex-shrink-0">
                      <img src={n.logo} alt={n.name} className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[14px] font-semibold text-neutral-900 dark:text-white block">{n.name}</span>
                      <p className="text-[12px] text-neutral-400 dark:text-neutral-500">{n.league} · {n.fans} Fans</p>
                    </div>
                    <i className="fa-solid fa-chevron-right text-[11px] text-neutral-300 dark:text-neutral-600" />
                  </div>
                ))}
              </>
            )}

            {showGames && matchedGames.length > 0 && (
              <>
                <div className="px-4 pt-3 pb-1">
                  <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                    style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                    Games
                  </span>
                </div>
                {matchedGames.map((g) => (
                  <div
                    key={g.id}
                    onClick={() => navigate(`/games/${g.id}`)}
                    role="button"
                    className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                  >
                    <div className="flex -space-x-1 flex-shrink-0">
                      <img src={g.homeTeam.logo} alt="" className="w-8 h-8 rounded-full border border-white dark:border-neutral-700 object-contain bg-neutral-100 dark:bg-neutral-700" />
                      <img src={g.awayTeam.logo} alt="" className="w-8 h-8 rounded-full border border-white dark:border-neutral-700 object-contain bg-neutral-100 dark:bg-neutral-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[14px] font-semibold text-neutral-900 dark:text-white block">
                        {g.homeTeam.abbreviation} vs {g.awayTeam.abbreviation}
                      </span>
                      <p className="text-[12px] text-neutral-400 dark:text-neutral-500">{g.statusDetail} · {g.league}</p>
                    </div>
                    {g.status === "LIVE" && <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                    <i className="fa-solid fa-chevron-right text-[11px] text-neutral-300 dark:text-neutral-600" />
                  </div>
                ))}
              </>
            )}

            {!hasAnyResults && (
              <p className="text-[14px] text-neutral-400 px-4 py-8 text-center">No results for &ldquo;{query}&rdquo;</p>
            )}
          </div>
        </>
      )}

      {!filtered && query.length === 0 && (
        <div className="bg-white dark:bg-neutral-950">
          {recentList.length > 0 && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between px-4 py-2">
                <span className="font-bold text-red-600 uppercase tracking-wider dark:text-red-500"
                  style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                  {t("recent_search")}
                </span>
                <button onClick={() => setRecentList([])} className="text-[12px] text-red-500 font-medium">
                  {t("see_all")}
                </button>
              </div>
              {recentList.map((r) => (
                <div key={r.id} className="flex items-center gap-3 px-4 py-2.5 border-b border-neutral-100 dark:border-neutral-800">
                  <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {r.avatar ? (
                      <img src={r.avatar} alt="" className="w-full h-full object-cover" />
                    ) : r.type === "nation" ? (
                      <i className="fa-solid fa-flag text-[12px] text-neutral-500 dark:text-neutral-400" />
                    ) : (
                      <i className="fa-solid fa-hashtag text-[12px] text-neutral-500 dark:text-neutral-400" />
                    )}
                  </div>
                  <button onClick={() => r.href !== "#" && navigate(r.href)} className="flex-1 text-left">
                    <span className="text-[14px] text-neutral-900 dark:text-white">{r.query}</span>
                  </button>
                  <button onClick={() => removeRecent(r.id)} className="text-neutral-300 dark:text-neutral-600 hover:text-neutral-500 dark:hover:text-neutral-400 transition-colors">
                    <i className="fa-solid fa-xmark text-[12px]" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col mt-2">
            <div className="px-4 py-2">
              <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                {t("suggested")}
              </span>
            </div>
            {suggestedPeople.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 px-4 py-2.5 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
              >
                <div
                  role="button"
                  onClick={() => p.href !== "#" && navigate(p.href)}
                  className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
                >
                  <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800 flex-shrink-0"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${p.id}`; }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-[14px] font-semibold text-neutral-900 dark:text-white">{p.name}</span>
                      {p.verified && <i className="fa-solid fa-circle-check text-[11px] text-red-600" />}
                    </div>
                    <p className="text-[12px] text-neutral-400 dark:text-neutral-500 truncate">{p.subtitle}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="text-[12px] font-semibold text-red-600 border border-red-200 dark:border-red-800 px-3 py-1 rounded-full hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors flex-shrink-0"
                >
                  {t("follow")}
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col mt-2">
            <div className="px-4 py-2">
              <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                {t("nations")}
              </span>
            </div>
            {suggestedNations.map((n) => (
              <div
                key={n.id}
                className="flex items-center gap-3 px-4 py-2.5 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
              >
                <div
                  role="button"
                  onClick={() => navigate(n.href)}
                  className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 flex-shrink-0">
                    <img src={n.img} alt={n.name} className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[14px] font-semibold text-neutral-900 dark:text-white block">{n.name}</span>
                    <p className="text-[12px] text-neutral-400 dark:text-neutral-500">{n.subtitle}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="text-[12px] font-semibold text-red-600 border border-red-200 dark:border-red-800 px-3 py-1 rounded-full hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors flex-shrink-0"
                >
                  {t("join")}
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col mt-2 mb-4">
            <div className="px-4 py-2">
              <span className="font-bold text-red-600 dark:text-red-500 uppercase tracking-wider"
                style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                {t("trending")}
              </span>
            </div>
            {trending.map((tr) => (
              <button
                key={tr.tag}
                onClick={() => navigate("/")}
                className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors text-left"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-[14px] font-bold text-neutral-900 dark:text-white">{tr.tag}</span>
                  <span className="text-[12px] text-neutral-400 dark:text-neutral-500">{tr.posts}</span>
                </div>
                <i className="fa-solid fa-arrow-trend-up text-[12px] text-neutral-300 dark:text-neutral-600" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Search(): JSX.Element {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  return (
    <>
      {/* MOBILE */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950 pb-[56px]">
        <div className="sticky top-0 z-40 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 h-12">
          <button onClick={() => window.history.back()}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
          </button>
          <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{t("search")}</span>
          <div className="w-8" />
        </div>
        <div className="flex-1 overflow-y-auto">
          <SearchContent />
        </div>
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>
            <div className="flex-1 min-w-0 overflow-y-auto">
              <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 h-12">
                <button onClick={() => window.history.back()}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
                </button>
                <span className="text-[14px] font-bold text-neutral-950 dark:text-white">{t("search")}</span>
                <div className="w-8" />
              </div>
              <div className="max-w-[696px] mx-auto">
                <SearchContent hideInput />
              </div>
            </div>
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
