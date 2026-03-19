import { useState } from "react";
import { useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { getAllGames, FlatGame, GameStatus } from "@/data/games";
import { TvIcon } from "lucide-react";

const LEAGUES = ["All", "NHL", "NBA", "CBB", "CFB"];

function statusOrder(s: GameStatus) {
  return { LIVE: 0, TODAY: 1, UPCOMING: 2, FINAL: 3 }[s];
}

/* ─── Shared game card ─── */
function GameCard({
  game,
  compact = false,
  onClick,
}: {
  game: FlatGame;
  compact?: boolean;
  onClick: () => void;
}) {
  const showScore = game.status === "LIVE" || game.status === "FINAL";
  const imgH = compact ? "h-[100px]" : "h-[140px]";

  return (
    <div
      onClick={onClick}
      className="flex flex-col border border-neutral-200 dark:border-neutral-700 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-shadow bg-white dark:bg-neutral-900"
    >
      {/* Team split panel */}
      <div className={`flex w-full relative bg-neutral-900 ${imgH}`}>
        {/* Left team */}
        <div
          className="flex-1 h-full relative overflow-hidden flex flex-col items-center justify-center gap-1"
          style={{ background: `linear-gradient(135deg, ${game.homeTeam.primaryColor}cc, ${game.homeTeam.primaryColor}66)` }}
        >
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/30">
            <img src={game.homeTeam.logo} alt={game.homeTeam.name} className="w-9 h-9 object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          </div>
          {showScore && game.homeTeam.score !== undefined && (
            <span className="text-white font-black text-[28px] leading-none drop-shadow">{game.homeTeam.score}</span>
          )}
          {!compact && (
            <div className="text-center px-1">
              <p className="text-white text-[11px] font-bold leading-tight drop-shadow">{game.homeTeam.name}</p>
              <p className="text-white/60 text-[9px]">{game.homeTeam.record}</p>
            </div>
          )}
        </div>

        {/* Center divider + status */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center z-10 gap-1">
          <div className="w-px h-full bg-white/20 absolute" />
          <div className="relative z-10 bg-neutral-900/80 backdrop-blur rounded-full px-2 py-1">
            {game.status === "LIVE" ? (
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[9px] font-bold text-white uppercase">LIVE</span>
              </div>
            ) : (
              <span className="text-[9px] font-bold text-white/70 uppercase tracking-wide">vs</span>
            )}
          </div>
        </div>

        {/* Right team */}
        <div
          className="flex-1 h-full relative overflow-hidden flex flex-col items-center justify-center gap-1"
          style={{ background: `linear-gradient(225deg, ${game.awayTeam.primaryColor}cc, ${game.awayTeam.primaryColor}66)` }}
        >
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/30">
            <img src={game.awayTeam.logo} alt={game.awayTeam.name} className="w-9 h-9 object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          </div>
          {showScore && game.awayTeam.score !== undefined && (
            <span className="text-white font-black text-[28px] leading-none drop-shadow">{game.awayTeam.score}</span>
          )}
          {!compact && (
            <div className="text-center px-1">
              <p className="text-white text-[11px] font-bold leading-tight drop-shadow">{game.awayTeam.name}</p>
              <p className="text-white/60 text-[9px]">{game.awayTeam.record}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-neutral-900">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-950 dark:text-white font-bold text-[13px]">
              {game.homeTeam.abbreviation} vs {game.awayTeam.abbreviation}
            </span>
            <span className="text-[9px] font-bold bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400 px-1.5 py-0.5 rounded-full uppercase">{game.league}</span>
          </div>
          <span className="text-[10px] text-neutral-500">{game.statusDetail}</span>
        </div>

        {game.status === "LIVE" ? (
          <div className="flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-xl flex-shrink-0">
            <TvIcon className="w-3 h-3" />
            <span>Watch Live</span>
          </div>
        ) : game.status === "FINAL" ? (
          <span className={`text-[11px] font-bold flex-shrink-0 ${game.statusDetail.includes("W ") ? "text-green-600" : "text-red-500"}`}>
            {game.statusDetail}
          </span>
        ) : (
          <button className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors text-neutral-700 dark:text-neutral-200 text-[10px] font-bold px-2.5 py-1.5 rounded-xl flex-shrink-0">
            <i className="fa-regular fa-bell text-[10px]" />
            <span>Remind me</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Mobile feed ─── */
function MobileGamesFeed({ onGameClick }: { onGameClick: (id: string) => void }) {
  const [activeLeague, setActiveLeague] = useState("All");
  const all = getAllGames();
  const filtered = activeLeague === "All" ? all : all.filter((g) => g.league === activeLeague);
  const live = filtered.filter((g) => g.status === "LIVE");
  const upcoming = filtered.filter((g) => g.status === "TODAY" || g.status === "UPCOMING");
  const past = filtered.filter((g) => g.status === "FINAL");

  return (
    <div className="flex flex-col w-full min-h-full bg-white dark:bg-neutral-950">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-3">
        <h1
          className="text-[32px] font-black text-neutral-950 dark:text-white leading-none uppercase"
          style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}
        >
          Games
        </h1>

        {/* League filter pills */}
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1 scrollbar-hide">
          {LEAGUES.map((l) => (
            <button
              key={l}
              onClick={() => setActiveLeague(l)}
              className={`flex-shrink-0 text-[12px] font-bold px-3 py-1.5 rounded-full transition-colors ${
                activeLeague === l
                  ? "bg-red-600 text-white"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6 px-4 py-4">
        {live.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Live Now
            </h3>
            <div className="flex flex-col gap-3">
              {live.map((g) => <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />)}
            </div>
          </section>
        )}
        {upcoming.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Upcoming</h3>
            <div className="flex flex-col gap-3">
              {upcoming.map((g) => <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />)}
            </div>
          </section>
        )}
        {past.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Recent Results</h3>
            <div className="flex flex-col gap-3">
              {past.map((g) => <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

/* ─── Desktop grid feed ─── */
function DesktopGamesFeed({ onGameClick }: { onGameClick: (id: string) => void }) {
  const [activeLeague, setActiveLeague] = useState("All");
  const all = getAllGames();
  const filtered = activeLeague === "All" ? all : all.filter((g) => g.league === activeLeague);

  return (
    <div className="flex flex-col w-full h-full overflow-y-auto bg-white dark:bg-neutral-950">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-6 py-3 flex items-center justify-between">
        <h1
          className="text-[28px] font-black text-neutral-950 dark:text-white uppercase leading-none"
          style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}
        >
          Games
        </h1>
        <div className="flex gap-2">
          {LEAGUES.map((l) => (
            <button
              key={l}
              onClick={() => setActiveLeague(l)}
              className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors ${
                activeLeague === l
                  ? "bg-red-600 text-white"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* 2-column grid */}
      <div className="p-5 grid grid-cols-2 gap-4">
        {filtered.map((g) => (
          <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />
        ))}
      </div>
    </div>
  );
}

/* ─── Page ─── */
export function Games() {
  const [, navigate] = useLocation();
  const handleGameClick = (id: string) => navigate(`/games/${id}`);

  return (
    <>
      {/* MOBILE */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="flex-1 overflow-y-auto pb-14">
          <MobileGamesFeed onGameClick={handleGameClick} />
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
            {/* Center+right merged: full-width game grid */}
            <div className="flex-1 min-w-0 overflow-hidden">
              <DesktopGamesFeed onGameClick={handleGameClick} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
