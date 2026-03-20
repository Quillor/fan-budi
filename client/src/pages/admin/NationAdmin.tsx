import { AdminLayout } from "@/components/AdminLayout";
import { nationStats } from "@/data/adminData";

export function NationAdmin() {
  const sorted = [...nationStats].sort((a, b) => b.engagementScore - a.engagementScore);
  const totalMembers = nationStats.reduce((s, n) => s + n.members, 0);
  const totalPostsToday = nationStats.reduce((s, n) => s + n.postsToday, 0);
  const avgEngagement = Math.round(nationStats.reduce((s, n) => s + n.engagementScore, 0) / nationStats.length);

  return (
    <AdminLayout title="Nation Admin">
      <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white mb-4">Nation Overview</h2>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Total Members", value: (totalMembers / 1000).toFixed(1) + "K" },
          { label: "Posts Today", value: totalPostsToday.toLocaleString() },
          { label: "Avg Engagement", value: avgEngagement + "/100" },
        ].map((m) => (
          <div key={m.label} className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 text-center">
            <p className="text-[22px] font-bold text-neutral-900 dark:text-white">{m.value}</p>
            <p className="text-[11px] text-neutral-500">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {sorted.map((nation, i) => (
          <div key={nation.id} data-testid={`nation-stat-${nation.id}`}
            className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[12px] font-bold text-neutral-500 flex-shrink-0">
                {i + 1}
              </div>
              <img src={nation.logo} alt="" className="w-8 h-8 object-contain flex-shrink-0" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{nation.name}</p>
                <p className="text-[11px] text-neutral-500">{nation.league} · Top contributor: {nation.topContributor}</p>
              </div>
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full border-[3px] flex items-center justify-center" style={{ borderColor: nation.engagementScore >= 85 ? "#22C55E" : nation.engagementScore >= 70 ? "#F59E0B" : "#EF4444" }}>
                  <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{nation.engagementScore}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: "Members", value: (nation.members / 1000).toFixed(1) + "K" },
                { label: "Growth", value: "+" + nation.memberChange },
                { label: "Active", value: nation.activePct + "%" },
                { label: "Posts/day", value: String(nation.postsToday) },
              ].map((m) => (
                <div key={m.label}>
                  <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{m.value}</p>
                  <p className="text-[10px] text-neutral-400">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
