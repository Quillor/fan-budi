import { useState } from "react";

const tabs = ["Recent", "Today", "Upcoming"];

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

const ESPN_NHL = (id: number) => `https://a.espncdn.com/i/headshots/nhl/players/full/${id}.png`;
const ESPN_NFL = (id: number) => `https://a.espncdn.com/i/headshots/nfl/players/full/${id}.png`;
const NBA_CDN  = (id: number) => `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`;

const games: GameCardData[] = [
  // Card 1 — Featured LIVE: Flames vs Hurricanes
  {
    featured: true,
    left: {
      logo: "/figmaAssets/game-logo-flames.png",
      name: "FLAMES",
      player: "Jarome Iginla",
      avatar: ESPN_NHL(3188),
      score: "2",
      teamColor: "#faaf19",
      align: "left",
    },
    right: {
      logo: "/figmaAssets/game-logo-hurricanes.png",
      name: "HURRICANES",
      player: "Justin Williams",
      avatar: ESPN_NHL(2270),
      score: "1",
      teamColor: "#b00505",
      align: "right",
    },
    footerTime: "2ND  0:08",
    isLive: true,
    liveText: "LIVE",
  },
  // Card 2 — Duke vs UNC, today
  {
    left: {
      logo: "/figmaAssets/game-logo-duke.png",
      name: "DUKE",
      record: "4-1",
      player: "Christian Laettner",
      avatar: NBA_CDN(2440),
      teamColor: "#00009c",
      bgPhoto: "/figmaAssets/game-bg-duke.png",
      align: "left",
    },
    right: {
      logo: "/figmaAssets/game-logo-unc.png",
      name: "UNC",
      record: "4-1",
      player: "Roy Williams",
      avatar: "https://a.espncdn.com/i/headshots/ncb/coaches/full/2032.png",
      teamColor: "#7da9d5",
      bgPhoto: "/figmaAssets/game-bg-unc.png",
      align: "right",
    },
    footerTime: "6PM TODAY",
  },
  // Card 3 — Flyers vs Bruins, today
  {
    left: {
      logo: "/figmaAssets/game-logo-flyers.png",
      name: "FLYERS",
      record: "12-1",
      player: "Kevin Stevens",
      avatar: ESPN_NHL(1374),
      teamColor: "#e43200",
      bgPhoto: "/figmaAssets/game-bg-flyers.png",
      align: "left",
    },
    right: {
      logo: "/figmaAssets/game-logo-bruins.png",
      name: "BRUINS",
      record: "12-1",
      player: "Patrice Bergeron",
      avatar: ESPN_NHL(3267),
      teamColor: "#f5c800",
      bgPhoto: "/figmaAssets/game-bg-bruins.png",
      align: "right",
    },
    footerTime: "7PM TODAY",
  },
  // Card 4 — Hokies vs Tigers
  {
    left: {
      logo: "/figmaAssets/game-logo-4a.png",
      name: "HOKIES",
      record: "8-3",
      player: "Michael Vick",
      avatar: "/figmaAssets/commentators/michael-vick.png",
      teamColor: "#cf4420",
      bgPhoto: "/figmaAssets/game-bg-4a.png",
      align: "left",
    },
    right: {
      logo: "/figmaAssets/game-logo-4b.png",
      name: "TIGERS",
      record: "9-2",
      player: "Deshaun Watson",
      avatar: ESPN_NFL(3054211),
      teamColor: "#f56600",
      bgPhoto: "/figmaAssets/game-bg-4b.png",
      align: "right",
    },
    footerTime: "8PM TODAY",
  },
];

function TeamHalf({ side, featured }: { side: TeamSide; featured?: boolean }) {
  const isLeft = side.align === "left";
  return (
    <div className="relative flex-1 h-full overflow-hidden flex flex-col justify-end pb-2 pt-1 px-1">
      {/* Background photo */}
      {side.bgPhoto && (
        <img
          src={side.bgPhoto}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      )}

      {/* Team color diagonal stripe */}
      <div
        className="absolute z-[2] pointer-events-none"
        style={{
          inset: 0,
          background: `linear-gradient(${isLeft ? "135deg" : "225deg"}, ${side.teamColor}99 0%, transparent 60%)`,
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
          <div className="relative flex-shrink-0 w-8 h-8 rounded-full overflow-hidden border border-white">
            <img
              src={side.logo}
              alt={side.name}
              className="absolute inset-0 w-full h-full object-cover"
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

        {/* Commentator avatar + player name */}
        <div className={`flex items-center gap-1.5 ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
          {side.avatar && (
            <img
              src={side.avatar}
              alt={side.player}
              className="w-7 h-7 rounded-full object-cover border border-white/50 shadow flex-shrink-0"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://i.pravatar.cc/80?u=${side.player.replace(/\s/g, "")}`;
              }}
            />
          )}
          <p
            className={`text-[#fafafa] text-[14px] font-semibold leading-[20px] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] whitespace-nowrap ${isLeft ? "text-left" : "text-right"}`}
          >
            {side.player}
          </p>
        </div>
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
  const [activeTab, setActiveTab] = useState(1);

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
        {games.map((game, i) => (
          <GameCard key={i} game={game} />
        ))}
      </div>
    </aside>
  );
}
