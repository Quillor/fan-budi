import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { ChevronLeftIcon, TvIcon } from "lucide-react";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { getGameById, getAllGames, FlatGame } from "@/data/games";

/* ─── Hero panel: split team colors with logos + scores ─── */
function GameHero({ game }: { game: FlatGame }) {
  const showScore = game.status === "LIVE" || game.status === "FINAL";

  return (
    <div className="relative w-full flex" style={{ height: 220 }}>
      {/* Left — home team */}
      <div
        className="flex-1 flex flex-col items-center justify-center gap-2"
        style={{ background: `linear-gradient(135deg, ${game.homeTeam.primaryColor}, ${game.homeTeam.primaryColor}99)` }}
      >
        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/40 shadow-lg">
          <img src={game.homeTeam.logo} alt={game.homeTeam.name} className="w-14 h-14 object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>
        {showScore && game.homeTeam.score !== undefined ? (
          <span className="text-white font-black text-[48px] leading-none drop-shadow-lg">{game.homeTeam.score}</span>
        ) : (
          <div className="text-center">
            <p className="text-white text-[13px] font-bold drop-shadow">{game.homeTeam.name}</p>
            <p className="text-white/60 text-[11px]">{game.homeTeam.record}</p>
          </div>
        )}
      </div>

      {/* Center status pill */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none gap-2">
        <div className="w-px h-full bg-white/25 absolute" />
        <div className="relative bg-neutral-900/80 backdrop-blur rounded-2xl px-4 py-2 flex flex-col items-center gap-1">
          {game.status === "LIVE" && (
            <div className="flex items-center gap-1.5 bg-red-600 rounded-full px-2.5 py-0.5 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wide">LIVE</span>
            </div>
          )}
          <span className="text-white text-[11px] font-semibold text-center leading-tight">{game.statusDetail}</span>
        </div>
      </div>

      {/* Right — away team */}
      <div
        className="flex-1 flex flex-col items-center justify-center gap-2"
        style={{ background: `linear-gradient(225deg, ${game.awayTeam.primaryColor}, ${game.awayTeam.primaryColor}99)` }}
      >
        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/40 shadow-lg">
          <img src={game.awayTeam.logo} alt={game.awayTeam.name} className="w-14 h-14 object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>
        {showScore && game.awayTeam.score !== undefined ? (
          <span className="text-white font-black text-[48px] leading-none drop-shadow-lg">{game.awayTeam.score}</span>
        ) : (
          <div className="text-center">
            <p className="text-white text-[13px] font-bold drop-shadow">{game.awayTeam.name}</p>
            <p className="text-white/60 text-[11px]">{game.awayTeam.record}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Detail body: venue, teams, commentators, action ─── */
function GameBody({ game }: { game: FlatGame }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Overview", "Commentators"];

  return (
    <div className="flex flex-col bg-white dark:bg-neutral-950">
      {/* Team name row */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex-1 text-center">
          <p className="text-[14px] font-black text-neutral-900 dark:text-white uppercase" style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica" }}>
            {game.homeTeam.name}
          </p>
          <p className="text-[10px] text-neutral-400 font-medium">{game.homeTeam.record}</p>
        </div>
        <div className="px-3 flex flex-col items-center">
          <span className="text-[10px] font-bold text-neutral-400 uppercase">vs</span>
          <span className="text-[10px] text-neutral-400">{game.league}</span>
        </div>
        <div className="flex-1 text-center">
          <p className="text-[14px] font-black text-neutral-900 dark:text-white uppercase" style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica" }}>
            {game.awayTeam.name}
          </p>
          <p className="text-[10px] text-neutral-400 font-medium">{game.awayTeam.record}</p>
        </div>
      </div>

      {/* Venue */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <i className="fa-solid fa-location-dot text-[13px] text-red-600" />
        <span className="text-[12px] text-neutral-600 font-medium">{game.venue}</span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-neutral-200 dark:border-neutral-800">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-1 py-2.5 text-[12px] font-bold transition-colors ${
              activeTab === i ? "text-red-600 border-b-2 border-red-600" : "text-neutral-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 0 && (
        <div className="px-4 py-4 flex flex-col gap-4">
          {/* Action button */}
          {game.status === "LIVE" ? (
            <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-[14px] rounded-2xl flex items-center justify-center gap-2 transition-colors">
              <TvIcon className="w-4 h-4" />
              Watch Live
            </button>
          ) : game.status !== "FINAL" ? (
            <button className="w-full py-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 font-bold text-[14px] rounded-2xl flex items-center justify-center gap-2 transition-colors">
              <i className="fa-regular fa-bell text-[13px]" />
              Set Reminder
            </button>
          ) : null}

          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Status", value: game.status },
              { label: "League", value: game.league },
              { label: "Venue", value: game.venue.split("·")[0].trim() },
            ].map((s) => (
              <div key={s.label} className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 text-center">
                <p className="text-[10px] text-neutral-400 uppercase tracking-wide font-bold mb-1">{s.label}</p>
                <p className="text-[12px] font-bold text-neutral-800 dark:text-neutral-200 leading-tight">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 1 && (
        <div className="px-4 py-4 flex flex-col gap-3">
          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">On the call tonight</p>
          {game.commentators.map((c, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-2xl">
              <img src={c.avatar} alt={c.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-white dark:border-neutral-700 shadow-md flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{c.name}</p>
                <p className="text-[11px] text-neutral-500">{c.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Right sidebar: other games list ─── */
function OtherGamesList({ currentId, onGameClick }: { currentId: string; onGameClick: (id: string) => void }) {
  const others = getAllGames().filter((g) => g.id !== currentId).slice(0, 8);

  return (
    <aside className="flex flex-col h-full w-full overflow-y-auto bg-white dark:bg-neutral-950 border-l border-neutral-200 dark:border-neutral-800">
      <div className="sticky top-0 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-3 z-10">
        <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Other Games</span>
      </div>
      <div className="flex flex-col gap-2 px-3 py-3">
        {others.map((g) => (
          <div
            key={g.id}
            onClick={() => onGameClick(g.id)}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer transition-colors border border-neutral-100 dark:border-neutral-800"
          >
            {/* Mini team split */}
            <div className="flex-shrink-0 flex rounded-lg overflow-hidden w-[64px] h-[40px]">
              <div className="flex-1 flex items-center justify-center" style={{ background: g.homeTeam.primaryColor + "aa" }}>
                <img src={g.homeTeam.logo} alt={g.homeTeam.name} className="w-7 h-7 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>
              <div className="flex-1 flex items-center justify-center" style={{ background: g.awayTeam.primaryColor + "aa" }}>
                <img src={g.awayTeam.logo} alt={g.awayTeam.name} className="w-7 h-7 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-neutral-800 dark:text-neutral-200 leading-tight truncate">
                {g.homeTeam.abbreviation} vs {g.awayTeam.abbreviation}
              </p>
              <p className="text-[9px] text-neutral-400">{g.statusDetail}</p>
            </div>

            {g.status === "LIVE" && (
              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

/* ─── Page ─── */
export function GameDetails() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const game = getGameById(params.id);

  if (!game) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-neutral-500">Game not found.</p>
        <button onClick={() => navigate("/games")} className="text-red-600 font-bold underline">Back to Games</button>
      </div>
    );
  }

  const handleGameClick = (id: string) => navigate(`/games/${id}`);

  return (
    <>
      {/* MOBILE */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        {/* Fixed back button */}
        <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-transparent">
          <button
            onClick={() => navigate("/games")}
            className="w-9 h-9 flex items-center justify-center bg-black/40 backdrop-blur rounded-full text-white"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <span className="text-white font-bold text-[14px] drop-shadow">Game Details</span>
        </div>

        <div className="flex-1 overflow-y-auto pb-16">
          <GameHero game={game} />
          <GameBody game={game} />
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

            {/* Left sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>

            {/* Center: game detail */}
            <div className="flex-1 min-w-0 overflow-y-auto bg-white dark:bg-neutral-950">
              <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-2 flex items-center gap-2">
                <button
                  onClick={() => navigate("/games")}
                  className="flex items-center gap-1.5 text-neutral-500 hover:text-neutral-800 transition-colors text-[12px] font-medium"
                >
                  <ChevronLeftIcon className="w-4 h-4" />
                  All Games
                </button>
              </div>
              <div className="max-w-[696px] mx-auto">
                <GameHero game={game} />
                <GameBody game={game} />
              </div>
            </div>

            {/* Right: other games (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800">
              <OtherGamesList currentId={game.id} onGameClick={handleGameClick} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
