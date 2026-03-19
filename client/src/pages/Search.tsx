import { useState } from "react";
import { useLocation } from "wouter";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";

const NBA = (id: string) => `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`;
const NHL = (team: string, id: string) =>
  `https://assets.nhle.com/mugs/nhl/20242025/${team}/${id}.png`;

const recentSearches = [
  { id: "r1", query: "Caniacs Nation", type: "nation", href: "/nation/caniac-nation" },
  { id: "r2", query: "LeBron James", type: "person", avatar: NBA("2544"), href: "/profile/lebron" },
  { id: "r3", query: "Sebastian Aho", type: "person", avatar: NHL("CAR", "8478427"), href: "/profile/aho" },
  { id: "r4", query: "#LetsGoCanes", type: "hashtag", href: "/" },
];

const suggestedPeople = [
  { id: "s1", name: "LeBron James", subtitle: "Laker Nation · 4.2M followers", avatar: NBA("2544"), href: "/profile/lebron", verified: true },
  { id: "s2", name: "Stephen Curry", subtitle: "Warrior Nation · 3.8M followers", avatar: NBA("201939"), href: "/profile/curry", verified: true },
  { id: "s3", name: "Sebastian Aho", subtitle: "Caniacs Nation · 1.2M followers", avatar: NHL("CAR", "8478427"), href: "/profile/aho", verified: true },
  { id: "s4", name: "Andrei Svechnikov", subtitle: "Caniacs Nation · 980K followers", avatar: NHL("CAR", "8480830"), href: "/profile/svech", verified: true },
  { id: "s5", name: "Jaccob Slavin", subtitle: "Caniacs Nation · 5.2M followers", avatar: "/figmaAssets/image-4.png", href: "/profile/jaccob-slavin", verified: true },
];

const suggestedNations = [
  { id: "n1", name: "Caniacs Nation", subtitle: "NHL · 8.2K members", href: "/nation/caniac-nation", img: "/figmaAssets/image-3-1.png" },
  { id: "n2", name: "Laker Nation", subtitle: "NBA · 24.1K members", href: "/nation/laker-nation", img: "/figmaAssets/-imageurl-11.png" },
  { id: "n3", name: "Duke Basketball Nation", subtitle: "ACC · 12.1K members", href: "/nation/duke-basketball-nation", img: "/figmaAssets/-imageurl-5.png" },
];

const trending = [
  { tag: "#LetsGoCanes",    posts: "14.2K posts", href: "/" },
  { tag: "#LakeShow",       posts: "31.8K posts", href: "/" },
  { tag: "#DubNation",      posts: "9.4K posts",  href: "/" },
  { tag: "#GoPackGo",       posts: "6.7K posts",  href: "/" },
  { tag: "#MarchMadness",   posts: "88.3K posts", href: "/" },
  { tag: "#NHLPlayoffs",    posts: "22.1K posts", href: "/" },
];

function SearchContent() {
  const [, navigate] = useLocation();
  const [query, setQuery] = useState("");
  const [recentList, setRecentList] = useState(recentSearches);

  const removeRecent = (id: string) =>
    setRecentList((prev) => prev.filter((r) => r.id !== id));

  const filtered = query.length > 0
    ? [
        ...suggestedPeople.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
      ]
    : null;

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Search input */}
      <div className="flex-shrink-0 px-4 py-3 border-b border-neutral-100 bg-white">
        <div className="flex items-center gap-2 px-3 h-10 rounded-xl bg-neutral-50 border border-neutral-200">
          <i className="fa-solid fa-magnifying-glass text-[13px] text-neutral-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search with Fan Budi AI..."
            className="flex-1 bg-transparent text-[14px] text-neutral-900 placeholder-neutral-400 outline-none"
          />
          {query.length > 0 && (
            <button onClick={() => setQuery("")} className="text-neutral-400 hover:text-neutral-700">
              <i className="fa-solid fa-xmark text-[12px]" />
            </button>
          )}
        </div>
      </div>

      {/* Live results when typing */}
      {filtered && (
        <div className="flex flex-col">
          {filtered.length === 0 ? (
            <p className="text-[14px] text-neutral-400 px-4 py-8 text-center">No results for "{query}"</p>
          ) : (
            filtered.map((p) => (
              <button
                key={p.id}
                onClick={() => navigate(p.href)}
                className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 hover:bg-neutral-50 transition-colors text-left"
              >
                <div className="relative flex-shrink-0">
                  <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-full object-cover bg-neutral-100"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${p.id}`; }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[14px] font-semibold text-neutral-900">{p.name}</span>
                    {p.verified && <i className="fa-solid fa-circle-check text-[11px] text-red-600" />}
                  </div>
                  <p className="text-[12px] text-neutral-400 truncate">{p.subtitle}</p>
                </div>
                <i className="fa-solid fa-chevron-right text-[11px] text-neutral-300" />
              </button>
            ))
          )}
        </div>
      )}

      {/* Default state */}
      {!filtered && (
        <>
          {/* Recent searches */}
          {recentList.length > 0 && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between px-4 py-2">
                <span className="text-[13px] font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                  Recent Search
                </span>
                <button
                  onClick={() => setRecentList([])}
                  className="text-[12px] text-red-500 font-medium"
                >
                  See All
                </button>
              </div>
              {recentList.map((r) => (
                <div key={r.id} className="flex items-center gap-3 px-4 py-2.5 border-b border-neutral-100">
                  <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {r.avatar ? (
                      <img src={r.avatar} alt="" className="w-full h-full object-cover" />
                    ) : r.type === "nation" ? (
                      <i className="fa-solid fa-flag text-[12px] text-neutral-500" />
                    ) : (
                      <i className="fa-solid fa-hashtag text-[12px] text-neutral-500" />
                    )}
                  </div>
                  <button onClick={() => navigate(r.href)} className="flex-1 text-left">
                    <span className="text-[14px] text-neutral-900">{r.query}</span>
                  </button>
                  <button onClick={() => removeRecent(r.id)} className="text-neutral-300 hover:text-neutral-500 transition-colors">
                    <i className="fa-solid fa-xmark text-[12px]" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Suggested people */}
          <div className="flex flex-col mt-2">
            <div className="px-4 py-2">
              <span className="font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                Suggested
              </span>
            </div>
            {suggestedPeople.slice(0, 4).map((p) => (
              <button
                key={p.id}
                onClick={() => navigate(p.href)}
                className="flex items-center gap-3 px-4 py-2.5 border-b border-neutral-100 hover:bg-neutral-50 transition-colors text-left"
              >
                <div className="relative flex-shrink-0">
                  <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-full object-cover bg-neutral-100"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${p.id}`; }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[14px] font-semibold text-neutral-900">{p.name}</span>
                    {p.verified && <i className="fa-solid fa-circle-check text-[11px] text-red-600" />}
                  </div>
                  <p className="text-[12px] text-neutral-400 truncate">{p.subtitle}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="text-[12px] font-semibold text-red-600 border border-red-200 px-3 py-1 rounded-full hover:bg-red-50 transition-colors flex-shrink-0"
                >
                  Follow
                </button>
              </button>
            ))}
          </div>

          {/* Suggested nations */}
          <div className="flex flex-col mt-2">
            <div className="px-4 py-2">
              <span className="font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                Nations
              </span>
            </div>
            {suggestedNations.map((n) => (
              <button
                key={n.id}
                onClick={() => navigate(n.href)}
                className="flex items-center gap-3 px-4 py-2.5 border-b border-neutral-100 hover:bg-neutral-50 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-100 flex-shrink-0">
                  <img src={n.img} alt={n.name} className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[14px] font-semibold text-neutral-900 block">{n.name}</span>
                  <p className="text-[12px] text-neutral-400">{n.subtitle}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="text-[12px] font-semibold text-red-600 border border-red-200 px-3 py-1 rounded-full hover:bg-red-50 transition-colors flex-shrink-0"
                >
                  Join
                </button>
              </button>
            ))}
          </div>

          {/* Trending */}
          <div className="flex flex-col mt-2 mb-4">
            <div className="px-4 py-2">
              <span className="font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "16px" }}>
                Trending
              </span>
            </div>
            {trending.map((t) => (
              <button
                key={t.tag}
                onClick={() => navigate("/")}
                className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-100 hover:bg-neutral-50 transition-colors text-left"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-[14px] font-bold text-neutral-900">{t.tag}</span>
                  <span className="text-[12px] text-neutral-400">{t.posts}</span>
                </div>
                <i className="fa-solid fa-arrow-trend-up text-[12px] text-neutral-300" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Search(): JSX.Element {
  const [, navigate] = useLocation();

  return (
    <>
      {/* ─── MOBILE ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white pb-[56px]">
        <div className="sticky top-0 z-40 bg-white border-b border-neutral-200 flex items-center justify-between px-4 h-12">
          <button onClick={() => window.history.back()} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100">
            <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800" />
          </button>
          <span className="text-[15px] font-bold text-neutral-950">Search</span>
          <div className="w-8" />
        </div>
        <div className="flex-1 overflow-y-auto">
          <SearchContent />
        </div>
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* ─── DESKTOP ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white min-h-0">
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200">
              <NationsSidebar />
            </div>
            <div className="flex-1 min-w-0 overflow-y-auto">
              <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 flex items-center justify-between px-4 h-12">
                <button onClick={() => window.history.back()} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100">
                  <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800" />
                </button>
                <span className="text-[14px] font-bold text-neutral-950">Search</span>
                <div className="w-8" />
              </div>
              <div className="max-w-[696px] mx-auto">
                <SearchContent />
              </div>
            </div>
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
