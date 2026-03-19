import { NationGame, GameStatus, nationGames } from "@/data/games";

function StatusBadge({ status, detail }: { status: GameStatus; detail: string }) {
  if (status === "LIVE") {
    return (
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          LIVE
        </span>
        <span className="text-[11px] font-semibold text-white/80">{detail}</span>
      </div>
    );
  }
  if (status === "TODAY") {
    return (
      <div className="flex items-center gap-2">
        <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wide">
          TODAY
        </span>
        <span className="text-[11px] font-semibold text-white/80">{detail}</span>
      </div>
    );
  }
  if (status === "UPCOMING") {
    return (
      <span className="text-[11px] font-semibold text-white/80 uppercase tracking-wide">{detail}</span>
    );
  }
  const isWin = detail.includes(" W ");
  return (
    <span className={`text-[11px] font-bold uppercase tracking-wide ${isWin ? "text-green-400" : "text-red-400"}`}>
      {detail}
    </span>
  );
}

function GameCard({ game }: { game: NationGame }) {
  const showScore = game.status === "LIVE" || game.status === "FINAL";
  const home = game.homeTeam;
  const away = game.awayTeam;

  return (
    <div className="rounded-2xl overflow-hidden shadow-md border border-neutral-200 dark:border-neutral-800">

      {/* ── TEAM MATCHUP PANEL ── */}
      <div className="relative h-[140px] flex">

        {/* Home team — left half */}
        <div
          className="flex-1 flex flex-col items-center justify-center gap-1.5 relative overflow-hidden"
          style={{ backgroundColor: home.primaryColor }}
        >
          {/* Diagonal clip overlay on right edge */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to bottom right, ${home.primaryColor} 60%, ${home.primaryColor}cc 100%)`,
            }}
          />
          {/* Logo */}
          <div className="relative z-10 w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
            <img
              src={home.logo}
              alt={home.name}
              className="w-10 h-10 object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>
          {/* Name */}
          <p className="relative z-10 text-white text-[11px] font-bold text-center leading-tight px-2">
            {home.name}
          </p>
          <p className="relative z-10 text-white/60 text-[9px] font-medium">{home.record}</p>
          {/* Score */}
          {showScore && home.score !== undefined && (
            <p className="relative z-10 text-white text-[28px] font-black leading-none mt-0.5">
              {home.score}
            </p>
          )}
        </div>

        {/* Center pill — status */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="flex flex-col items-center gap-1">
            <div className="bg-neutral-900/80 backdrop-blur-sm rounded-full px-3 py-1.5">
              <StatusBadge status={game.status} detail={game.statusDetail} />
            </div>
            {!showScore && (
              <span className="text-[10px] font-bold text-white/60 bg-neutral-900/50 rounded-full px-2 py-0.5">
                VS
              </span>
            )}
          </div>
        </div>

        {/* Away team — right half */}
        <div
          className="flex-1 flex flex-col items-center justify-center gap-1.5 relative overflow-hidden"
          style={{ backgroundColor: away.primaryColor }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to bottom left, ${away.primaryColor} 60%, ${away.primaryColor}cc 100%)`,
            }}
          />
          <div className="relative z-10 w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
            <img
              src={away.logo}
              alt={away.name}
              className="w-10 h-10 object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>
          <p className="relative z-10 text-white text-[11px] font-bold text-center leading-tight px-2">
            {away.name}
          </p>
          <p className="relative z-10 text-white/60 text-[9px] font-medium">{away.record}</p>
          {showScore && away.score !== undefined && (
            <p className="relative z-10 text-white text-[28px] font-black leading-none mt-0.5">
              {away.score}
            </p>
          )}
        </div>
      </div>

      {/* ── BOTTOM INFO ── */}
      <div className="bg-white dark:bg-neutral-950 px-4 py-3 flex flex-col gap-2.5">

        {/* Venue */}
        <p className="text-[10px] text-neutral-400 font-medium text-center">
          {game.venue}
        </p>

        <div className="border-t border-neutral-100 dark:border-neutral-800" />

        {/* Commentators */}
        <div>
          <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-2">
            Commentators
          </p>
          <div className="flex items-center gap-4">
            {game.commentators.map((c, i) => (
              <div key={i} className="flex items-center gap-2 flex-1 min-w-0">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-9 h-9 rounded-full object-cover flex-shrink-0 border-2 border-neutral-200 dark:border-neutral-700 shadow-sm"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-neutral-900 dark:text-white leading-tight truncate">
                    {c.name}
                  </p>
                  <p className="text-[9px] text-neutral-400 leading-tight truncate">
                    {c.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action button */}
        {(game.status === "LIVE" || game.status === "TODAY" || game.status === "UPCOMING") && (
          <button
            className={`w-full py-2.5 rounded-xl text-[12px] font-bold transition-colors ${
              game.status === "LIVE"
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200"
            }`}
          >
            {game.status === "LIVE" ? "Watch Live" : "Set Reminder"}
          </button>
        )}
      </div>
    </div>
  );
}

export function NationGamesTab({ nationId }: { nationId: string }) {
  const games = nationGames[nationId];

  if (!games || games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-neutral-400">
        <i className="fa-solid fa-trophy text-4xl opacity-30" />
        <p className="text-sm font-medium">No games scheduled</p>
      </div>
    );
  }

  const live = games.filter((g) => g.status === "LIVE");
  const upcoming = games.filter((g) => g.status === "TODAY" || g.status === "UPCOMING");
  const past = games.filter((g) => g.status === "FINAL");

  return (
    <div className="flex flex-col gap-6 px-4 py-4">
      {live.length > 0 && (
        <section>
          <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Live Now
          </h3>
          <div className="flex flex-col gap-4">
            {live.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}
      {upcoming.length > 0 && (
        <section>
          <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Upcoming
          </h3>
          <div className="flex flex-col gap-4">
            {upcoming.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}
      {past.length > 0 && (
        <section>
          <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Recent Results
          </h3>
          <div className="flex flex-col gap-4">
            {past.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}
    </div>
  );
}
