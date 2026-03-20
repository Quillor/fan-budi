import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { scheduledGames } from "@/data/adminData";

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  scheduled: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-400" },
  live: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-600 dark:text-red-400" },
  final: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-600 dark:text-green-400" },
  postponed: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-600 dark:text-amber-400" },
};

export function GamesSchedule() {
  const [leagueFilter, setLeagueFilter] = useState("all");
  const filtered = leagueFilter === "all" ? scheduledGames : scheduledGames.filter((g) => g.league === leagueFilter);

  return (
    <AdminLayout title="Games Schedule">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Game Schedule</h2>
          <p className="text-[12px] text-neutral-500">{scheduledGames.length} games total</p>
        </div>
        <div className="flex gap-1.5">
          {["all", "NHL", "NBA", "ACC"].map((l) => (
            <button key={l} onClick={() => setLeagueFilter(l)} data-testid={`games-filter-${l.toLowerCase()}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${leagueFilter === l ? "bg-cyan-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {l === "all" ? "All" : l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((game) => {
          const style = STATUS_STYLES[game.status];
          return (
            <div key={game.id} data-testid={`game-row-${game.id}`}
              className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-bold text-neutral-900 dark:text-white">
                    {game.homeTeam} vs {game.awayTeam}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-neutral-500 flex-wrap">
                    <span className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-semibold">{game.league}</span>
                    <span>{game.date} · {game.time}</span>
                    <span>{game.venue}</span>
                    <span><i className="fa-solid fa-tv mr-0.5" />{game.broadcast}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize ${style.bg} ${style.text}`}>
                    {game.status === "live" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-1 animate-pulse" />}
                    {game.status}
                  </span>
                  {game.status === "live" && game.homeScore !== undefined && (
                    <span className="text-[16px] font-bold text-neutral-900 dark:text-white">
                      {game.homeScore} - {game.awayScore}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
