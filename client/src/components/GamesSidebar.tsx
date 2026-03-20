import { useState } from "react";
import { getAllGames, FlatGame } from "@/data/games";

const tabs = ["Today", "Upcoming", "Past"];

interface TeamSide {
  logo: string;
  name: string;
  record?: string;
  player: string;
  avatar?: string;
  score?: string;
  teamColor: string;
  bgPhoto?: string;
  align: "left" | "right";
}

interface GameCardData {
  featured?: boolean;
  left: TeamSide;
  right: TeamSide;
  footerTime: string;
  isLive?: boolean;
  liveText?: string;
}

function flatGameToCardData(game: FlatGame): GameCardData {
  const isLive = game.status === "LIVE";
  return {
    featured: isLive,
    left: {
      logo: game.homeTeam.logo,
      name: game.homeTeam.abbreviation,
      record: game.homeTeam.record,
      player: game.commentators[0].name,
      avatar: game.commentators[0].avatar,
      score: game.homeTeam.score !== undefined ? String(game.homeTeam.score) : undefined,
      teamColor: game.homeTeam.primaryColor,
      align: "left",
    },
    right: {
      logo: game.awayTeam.logo,
      name: game.awayTeam.abbreviation,
      record: game.awayTeam.record,
      player: game.commentators[1].name,
      avatar: game.commentators[1].avatar,
      score: game.awayTeam.score !== undefined ? String(game.awayTeam.score) : undefined,
      teamColor: game.awayTeam.primaryColor,
      align: "right",
    },
    footerTime: game.statusDetail,
    isLive,
    liveText: isLive ? "LIVE" : undefined,
  };
}

function getGamesForTab(tab: number): GameCardData[] {
  const all = getAllGames();
  let filtered: FlatGame[];
  if (tab === 0)      filtered = all.filter((g) => g.status === "LIVE" || g.status === "TODAY");
  else if (tab === 1) filtered = all.filter((g) => g.status === "UPCOMING");
  else                filtered = all.filter((g) => g.status === "FINAL");
  return filtered.map(flatGameToCardData);
}

function TeamHalf({ side, featured }: { side: TeamSide; featured?: boolean }) {
  const isLeft = side.align === "left";
  return (
    <div className="relative flex-1 h-full overflow-hidden flex flex-col justify-end pb-2 pt-1 px-1">
      {/* Team color solid base */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: side.teamColor }}
      />

      {/* Commentator headshot background */}
      {side.avatar && (
        <img
          src={side.avatar}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1]"
          style={{ objectPosition: "top center" }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      )}

      {/* Team color diagonal stripe */}
      <div
        className="absolute z-[2] pointer-events-none"
        style={{
          inset: 0,
          background: `linear-gradient(${isLeft ? "135deg" : "225deg"}, ${side.teamColor}cc 0%, ${side.teamColor}55 60%, transparent 80%)`,
        }}
      />

      {/* Dark gradient at bottom for text readability */}
      <div
        className="absolute bottom-0 z-[3] pointer-events-none"
        style={{
          left: isLeft ? "auto" : 0,
          right: isLeft ? 0 : "auto",
          width: "75%",
          height: "71px",
          background:
            "linear-gradient(169deg, rgba(0,0,0,0) 22%, rgba(0,0,0,0.85) 84%)",
        }}
      />

      {/* Content */}
      <div
        className={`relative z-[4] flex flex-col gap-px ${isLeft ? "items-start" : "items-end"}`}
      >
        {/* Team logo + name row */}
        <div
          className={`flex items-center gap-1 w-full ${isLeft ? "flex-row" : "flex-row-reverse"}`}
        >
          {/* Logo */}
          <div className="relative flex-shrink-0 w-8 h-8 rounded-full overflow-hidden border border-white bg-white/20">
            <img
              src={side.logo}
              alt={side.name}
              className="absolute inset-0 w-full h-full object-contain p-0.5"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>

          {/* Name + optional record */}
          <p
            className={`flex-1 min-w-0 text-[#fafafa] leading-[1.2] tracking-[-0.4px] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] ${isLeft ? "text-left" : "text-right"}`}
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            {side.record ? `${side.name} · ${side.record}` : side.name}
          </p>

          {/* Featured score */}
          {featured && side.score && (
            <span
              className="text-[#fafafa] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] leading-[1.2] tracking-[-1.1px] flex-shrink-0"
              style={{
                fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
                fontSize: "55px",
                fontWeight: 800,
              }}
            >
              {side.score}
            </span>
          )}
        </div>

        {/* Commentator name */}
        <p
          className={`text-[#fafafa] text-[14px] font-semibold leading-[20px] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] whitespace-nowrap ${isLeft ? "text-left" : "text-right"}`}
        >
          {side.player}
        </p>
      </div>
    </div>
  );
}

function GameCard({ game }: { game: GameCardData }) {
  return (
    <div className="flex flex-col border border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer hover:shadow-md transition-shadow">
      {/* Image area */}
      <div
        className="flex w-full relative bg-neutral-900"
        style={{ height: game.featured ? "145px" : "122px" }}
      >
        <TeamHalf side={game.left} featured={game.featured} />
        {/* Center divider */}
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/20 z-10" />
        <TeamHalf side={game.right} featured={game.featured} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-2 py-1 bg-white dark:bg-neutral-900">
        <span
          className="text-neutral-950 dark:text-white tracking-[-0.3px] whitespace-pre leading-none"
          style={{
            fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
            fontSize: "30px",
            fontWeight: 600,
          }}
        >
          {game.footerTime}
        </span>

        {game.isLive ? (
          <div className="flex items-center gap-1.5 bg-red-600 text-white text-[12px] font-semibold px-2 py-0.5 rounded-lg tracking-[0.18px] fb-live-glow">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse flex-shrink-0" />
            <span>LIVE</span>
          </div>
        ) : (
          <button className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors text-neutral-900 dark:text-white text-[12px] font-semibold px-2 py-0.5 rounded-lg tracking-[0.18px]">
            <i className="fa-regular fa-bell text-[10px]" />
            <span>Notify me</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function GamesSidebar() {
  const [activeTab, setActiveTab] = useState(0);
  const filteredGames = getGamesForTab(activeTab);

  return (
    <aside className="flex flex-col h-full w-full overflow-y-auto bg-white dark:bg-neutral-950">
      {/* Header */}
      <div className="flex items-center px-4 h-10 border-b border-neutral-100 dark:border-neutral-800">
        <span
          className="text-red-600 dark:text-red-500 uppercase"
          style={{
            fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
            fontSize: "30px",
            fontWeight: 600,
            letterSpacing: "-0.3px",
          }}
        >
          GAMES
        </span>
      </div>

      {/* Segmented tab control */}
      <div className="px-2.5 py-2.5">
        <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-[10px] p-[3px] w-full">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`flex-1 text-[14px] font-semibold py-1 px-2 rounded-[10px] transition-all tracking-[0.07px] whitespace-nowrap leading-[21px] ${
                activeTab === i
                  ? "bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-sm"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Game cards */}
      <div className="flex flex-col gap-2.5 px-2.5 pb-4">
        {filteredGames.map((game, i) => (
          <GameCard key={i} game={game} />
        ))}
        {filteredGames.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 gap-1.5 text-neutral-400">
            <i className="fa-regular fa-calendar text-[24px] opacity-40" />
            <p className="text-xs">No games</p>
          </div>
        )}
      </div>
    </aside>
  );
}
