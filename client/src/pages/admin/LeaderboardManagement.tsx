import { AdminLayout } from "@/components/AdminLayout";
import { nationStats } from "@/data/adminData";
import { leaderboards, formatPoints } from "@/data/leaderboard";

export function LeaderboardManagement() {
  return (
    <AdminLayout title="Leaderboard Management">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Leaderboards</h2>
          <p className="text-[12px] text-neutral-500">Season 3 · Active since Jan 2026</p>
        </div>
        <button data-testid="btn-reset-season" className="px-4 py-2 rounded-lg text-[12px] font-semibold bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors">
          <i className="fa-solid fa-rotate-right mr-1" />Reset Season
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {leaderboards.map((lb) => {
          const meta = nationStats.find((n) => n.id === lb.nationId);
          const top3 = lb.entries.slice(0, 3);
          return (
            <div key={lb.nationId} data-testid={`lb-card-${lb.nationId}`}
              className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="flex items-center gap-2 mb-3">
                {meta && <img src={meta.logo} alt="" className="w-6 h-6 object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />}
                <span className="text-[14px] font-bold text-neutral-900 dark:text-white">{meta?.name || lb.nationId}</span>
              </div>
              <div className="flex flex-col gap-2">
                {top3.map((entry, i) => (
                  <div key={entry.userId} className="flex items-center gap-2">
                    <span className="text-[14px] w-6 text-center">{["🥇","🥈","🥉"][i]}</span>
                    <img src={entry.avatar} alt="" className="w-7 h-7 rounded-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${entry.userId}`; }} />
                    <span className="text-[12px] font-medium text-neutral-700 dark:text-neutral-300 flex-1 truncate">{entry.name}</span>
                    <span className="text-[12px] font-bold text-neutral-500">{formatPoints(entry.points)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
                <span>{lb.entries.length} participants</span>
                <span>Top: {formatPoints(lb.entries[0]?.points ?? 0)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
