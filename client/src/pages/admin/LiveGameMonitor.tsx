import { AdminLayout } from "@/components/AdminLayout";
import { liveGameStats } from "@/data/adminData";

const STATUS_COLORS: Record<string, string> = {
  "pre-game": "#3B82F6", live: "#EF4444", halftime: "#F59E0B", final: "#22C55E",
};

export function LiveGameMonitor() {
  const totalFans = liveGameStats.reduce((s, g) => s + g.activeFans, 0);

  return (
    <AdminLayout title="Live Game Monitor">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Live Monitor</h2>
          <p className="text-[12px] text-neutral-500">{liveGameStats.length} active events · {totalFans.toLocaleString()} fans online</p>
        </div>
        <div className="flex items-center gap-1.5 text-[12px] text-green-500">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Live
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {liveGameStats.map((game) => (
          <div key={game.id} data-testid={`live-game-${game.id}`}
            className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[16px] font-bold text-neutral-900 dark:text-white">{game.matchup}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 font-semibold">{game.league}</span>
                  <span className="text-[12px] text-neutral-500">{game.elapsed}</span>
                </div>
              </div>
              <span className="text-[11px] px-2 py-1 rounded-full font-bold capitalize text-white" style={{ backgroundColor: STATUS_COLORS[game.status] }}>
                {game.status === "live" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-white mr-1 animate-pulse" />}
                {game.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Active Fans", value: game.activeFans.toLocaleString(), icon: "fa-solid fa-users", color: "#6366F1" },
                { label: "Posts/min", value: game.postsPerMin.toFixed(1), icon: "fa-solid fa-pen", color: "#3B82F6" },
                { label: "Peak Viewers", value: game.peakViewers.toLocaleString(), icon: "fa-solid fa-eye", color: "#10B981" },
                { label: "Sentiment", value: game.sentiment + "%", icon: "fa-solid fa-face-smile", color: game.sentiment >= 70 ? "#22C55E" : "#F59E0B" },
              ].map((m) => (
                <div key={m.label} className="flex items-center gap-2 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-2.5">
                  <i className={`${m.icon} text-[14px]`} style={{ color: m.color }} />
                  <div>
                    <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{m.value}</p>
                    <p className="text-[10px] text-neutral-400">{m.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
