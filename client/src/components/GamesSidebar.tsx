interface GameCardProps {
  status: "LIVE" | "FINAL" | "UPCOMING";
  league: string;
  homeTeam: string;
  homeScore?: number;
  awayTeam: string;
  awayScore?: number;
  homeAvatar: string;
  awayAvatar: string;
  time?: string;
  period?: string;
  viewers?: string;
  featured?: boolean;
}

const tabs = ["All", "NHL", "NBA", "NFL", "NCAA", "Soccer"];

const games: GameCardProps[] = [
  {
    status: "LIVE",
    league: "NHL",
    homeTeam: "Canes",
    homeScore: 3,
    awayTeam: "Flames",
    awayScore: 2,
    homeAvatar: "/figmaAssets/image-4.png",
    awayAvatar: "/figmaAssets/image-28.png",
    time: "14:32",
    period: "3rd Period",
    viewers: "24.1K watching",
    featured: true,
  },
  {
    status: "LIVE",
    league: "NBA",
    homeTeam: "Hornets",
    homeScore: 88,
    awayTeam: "Bulls",
    awayScore: 91,
    homeAvatar: "/figmaAssets/image-3.png",
    awayAvatar: "/figmaAssets/image-7.png",
    time: "5:14",
    period: "4th Quarter",
  },
  {
    status: "UPCOMING",
    league: "NFL",
    homeTeam: "Panthers",
    awayTeam: "Saints",
    homeAvatar: "/figmaAssets/image-33.png",
    awayAvatar: "/figmaAssets/image-25.png",
    time: "Tonight · 8:20 PM",
  },
  {
    status: "FINAL",
    league: "NCAA",
    homeTeam: "Duke",
    homeScore: 78,
    awayTeam: "UNC",
    awayScore: 72,
    homeAvatar: "/figmaAssets/image-27.png",
    awayAvatar: "/figmaAssets/image-22.png",
  },
];

function StatusBadge({ status }: { status: GameCardProps["status"] }) {
  if (status === "LIVE") {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-red-600 text-white rounded text-[10px] font-bold">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        LIVE
      </span>
    );
  }
  if (status === "FINAL") {
    return (
      <span className="inline-flex items-center px-1.5 py-0.5 bg-neutral-100 text-neutral-500 rounded text-[10px] font-bold">
        FINAL
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 bg-neutral-100 text-neutral-600 rounded text-[10px] font-semibold">
      {status}
    </span>
  );
}

function GameCard({
  status,
  league,
  homeTeam,
  homeScore,
  awayTeam,
  awayScore,
  homeAvatar,
  awayAvatar,
  time,
  period,
  viewers,
  featured,
}: GameCardProps) {
  return (
    <div
      className={`flex flex-col gap-2 p-3 rounded-xl border cursor-pointer transition-colors hover:bg-neutral-50 ${
        featured
          ? "border-red-200 bg-red-50/30"
          : "border-neutral-200 bg-white"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <StatusBadge status={status} />
          <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
            {league}
          </span>
        </div>
        {viewers && (
          <span className="text-[10px] text-neutral-400">{viewers}</span>
        )}
      </div>

      {/* Teams + scores */}
      <div className="flex items-center justify-between gap-2">
        {/* Away team */}
        <div className="flex flex-col items-center gap-1 flex-1">
          <div
            className="w-10 h-10 rounded-full bg-cover bg-center bg-neutral-100"
            style={{ backgroundImage: `url(${awayAvatar})` }}
          />
          <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] text-center">
            {awayTeam}
          </span>
          {awayScore !== undefined && (
            <span className="text-2xl font-bold text-neutral-900 leading-none">
              {awayScore}
            </span>
          )}
        </div>

        {/* VS / time */}
        <div className="flex flex-col items-center gap-0.5">
          {status === "UPCOMING" ? (
            <span className="text-xs text-neutral-400 font-medium text-center">
              {time}
            </span>
          ) : (
            <>
              {time && period && (
                <>
                  <span className="text-xs font-semibold text-neutral-500">
                    {time}
                  </span>
                  <span className="text-[10px] text-neutral-400 text-center">
                    {period}
                  </span>
                </>
              )}
              {status === "FINAL" && (
                <span className="text-xs text-neutral-400">vs</span>
              )}
            </>
          )}
        </div>

        {/* Home team */}
        <div className="flex flex-col items-center gap-1 flex-1">
          <div
            className="w-10 h-10 rounded-full bg-cover bg-center bg-neutral-100"
            style={{ backgroundImage: `url(${homeAvatar})` }}
          />
          <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] text-center">
            {homeTeam}
          </span>
          {homeScore !== undefined && (
            <span className="text-2xl font-bold text-neutral-900 leading-none">
              {homeScore}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function GamesSidebar() {
  return (
    <aside className="flex flex-col h-full w-full overflow-y-auto border-l border-neutral-200 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-100">
        <span className="text-xs font-semibold text-neutral-950 uppercase tracking-widest">
          Games
        </span>
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-neutral-100 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              i === 0
                ? "bg-neutral-950 text-white"
                : "text-neutral-500 hover:bg-neutral-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Game cards */}
      <div className="flex flex-col gap-3 p-3">
        {games.map((game, i) => (
          <GameCard key={i} {...game} />
        ))}
      </div>
    </aside>
  );
}
