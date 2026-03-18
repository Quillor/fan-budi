import { NationGame, GameStatus, nationGames } from "@/data/games";

function StatusBadge({ status, detail }: { status: GameStatus; detail: string }) {
  if (status === "LIVE") {
    return (
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          LIVE
        </span>
        <span className="text-[11px] font-semibold text-neutral-500">{detail}</span>
      </div>
    );
  }
  if (status === "FINAL") {
    const isWin = detail.includes("W ");
    return (
      <span
        className={`text-[11px] font-bold uppercase tracking-wide ${
          isWin ? "text-green-600" : "text-red-500"
        }`}
      >
        {detail}
      </span>
    );
  }
  if (status === "TODAY") {
    return (
      <div className="flex items-center gap-2">
        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-wide">
          TODAY
        </span>
        <span className="text-[11px] font-semibold text-neutral-500">{detail}</span>
      </div>
    );
  }
  return (
    <span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
      {detail}
    </span>
  );
}

function TeamRow({
  team,
  isHome,
  showScore,
}: {
  team: NationGame["homeTeam"];
  isHome: boolean;
  showScore: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${isHome ? "" : ""}`}>
      {/* Logo */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden bg-neutral-100"
        style={{ border: `2px solid ${team.primaryColor}22` }}
      >
        <img
          src={team.logo}
          alt={team.name}
          className="w-8 h-8 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>

      {/* Name + record */}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-bold text-neutral-900 leading-tight truncate">
          {team.name}
        </p>
        <p className="text-[10px] text-neutral-400 font-medium">{team.record}</p>
      </div>

      {/* Score */}
      {showScore && team.score !== undefined && (
        <span className="text-[22px] font-black text-neutral-900 tabular-nums leading-none">
          {team.score}
        </span>
      )}
    </div>
  );
}

function GameCard({ game }: { game: NationGame }) {
  const showScore = game.status === "LIVE" || game.status === "FINAL";

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
      {/* Top accent bar */}
      <div
        className="h-1 w-full"
        style={{ background: game.homeTeam.primaryColor }}
      />

      <div className="px-4 py-4 flex flex-col gap-3">
        {/* Status row */}
        <div className="flex items-center justify-between">
          <StatusBadge status={game.status} detail={game.statusDetail} />
          <span className="text-[10px] text-neutral-400 font-medium text-right leading-tight max-w-[160px]">
            {game.venue}
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-100" />

        {/* Teams */}
        <div className="flex flex-col gap-3">
          <TeamRow team={game.homeTeam} isHome showScore={showScore} />
          <div className="flex items-center gap-3">
            <div className="w-10 flex-shrink-0 flex items-center justify-center">
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">
                VS
              </span>
            </div>
            <div className="flex-1 h-px bg-neutral-100" />
          </div>
          <TeamRow team={game.awayTeam} isHome={false} showScore={showScore} />
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-100" />

        {/* Commentators */}
        <div>
          <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-2">
            Commentators
          </p>
          <div className="flex items-start gap-4">
            {game.commentators.map((c, i) => (
              <div key={i} className="flex items-center gap-2 flex-1 min-w-0">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-neutral-200"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-neutral-800 leading-tight truncate">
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
            className={`w-full py-2 rounded-xl text-[12px] font-bold transition-colors ${
              game.status === "LIVE"
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-neutral-100 hover:bg-neutral-200 text-neutral-700"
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
          <h3 className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Live Now
          </h3>
          <div className="flex flex-col gap-3">
            {live.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section>
          <h3 className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Upcoming
          </h3>
          <div className="flex flex-col gap-3">
            {upcoming.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h3 className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Recent Results
          </h3>
          <div className="flex flex-col gap-3">
            {past.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}
    </div>
  );
}
