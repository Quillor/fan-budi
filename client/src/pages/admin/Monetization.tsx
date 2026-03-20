import { AdminLayout } from "@/components/AdminLayout";
import { revenueMetrics, revenueStreams } from "@/data/adminData";

export function Monetization() {
  const totalRevenue = revenueStreams.reduce((s, r) => s + r.amount, 0);

  return (
    <AdminLayout title="Monetization">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Business Monetization</h2>
        <p className="text-[12px] text-neutral-500">Revenue overview and financial metrics</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {revenueMetrics.map((metric) => (
          <div key={metric.label} data-testid={`rev-metric-${metric.label.toLowerCase().replace(/\s+/g, "-")}`}
            className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="text-[11px] text-neutral-500 mb-1">{metric.label}</p>
            <p className="text-[20px] font-bold text-neutral-900 dark:text-white leading-tight">{metric.value}</p>
            <p className={`text-[12px] font-medium mt-1 ${metric.changeType === "up" ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>
              {metric.changeType === "up" ? <i className="fa-solid fa-arrow-trend-up mr-1" /> : <i className="fa-solid fa-arrow-trend-down mr-1" />}
              {metric.change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Revenue Streams</h3>
          <div className="flex flex-col gap-3">
            {revenueStreams.map((stream) => (
              <div key={stream.name} data-testid={`rev-stream-${stream.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stream.color }} />
                    <span className="text-[13px] text-neutral-700 dark:text-neutral-300">{stream.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-neutral-900 dark:text-white">${stream.amount.toLocaleString()}</span>
                    <span className="text-[11px] text-neutral-400">{stream.pct}%</span>
                  </div>
                </div>
                <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: stream.pct + "%", backgroundColor: stream.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <span className="text-[13px] font-bold text-neutral-900 dark:text-white">Total MRR</span>
            <span className="text-[18px] font-bold text-green-600 dark:text-green-400">${totalRevenue.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Subscription Tiers</h3>
          <div className="flex flex-col gap-3">
            {[
              { name: "Free", users: "80,780", pct: 95.9, revenue: "$0", color: "#9CA3AF" },
              { name: "Fan Pro ($4.99/mo)", users: "2,840", pct: 3.4, revenue: "$14,168", color: "#6366F1" },
              { name: "Nation Leader ($9.99/mo)", users: "480", pct: 0.6, revenue: "$4,795", color: "#F59E0B" },
              { name: "Superfan ($19.99/mo)", users: "100", pct: 0.1, revenue: "$1,999", color: "#EC4899" },
            ].map((tier) => (
              <div key={tier.name} className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: tier.color }} />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-neutral-900 dark:text-white">{tier.name}</p>
                  <p className="text-[11px] text-neutral-500">{tier.users} users ({tier.pct}%)</p>
                </div>
                <span className="text-[14px] font-bold text-neutral-900 dark:text-white flex-shrink-0">{tier.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
        <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Revenue by Nation</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { nation: "Laker Nation", revenue: "$9,800", payers: 820, color: "#552583" },
            { nation: "Warrior Nation", revenue: "$8,200", payers: 710, color: "#1D428A" },
            { nation: "Duke Basketball", revenue: "$6,100", payers: 540, color: "#003087" },
            { nation: "Caniac Nation", revenue: "$5,400", payers: 460, color: "#CE1126" },
            { nation: "Tarheel Nation", revenue: "$4,800", payers: 390, color: "#4B9CD3" },
            { nation: "Wolfpack Football", revenue: "$3,200", payers: 240, color: "#CC0000" },
            { nation: "Clemson Nation", revenue: "$2,400", payers: 180, color: "#F66733" },
            { nation: "Hokie Nation", revenue: "$1,900", payers: 140, color: "#CF4420" },
            { nation: "Calgary Flames", revenue: "$1,000", payers: 80, color: "#C8102E" },
          ].map((n) => (
            <div key={n.nation} className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: n.color }} />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-neutral-700 dark:text-neutral-300 truncate">{n.nation}</p>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-[12px] font-bold text-neutral-900 dark:text-white">{n.revenue}</p>
                <p className="text-[10px] text-neutral-400">{n.payers} payers</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
