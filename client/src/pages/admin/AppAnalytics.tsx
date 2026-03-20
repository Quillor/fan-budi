import { AdminLayout } from "@/components/AdminLayout";
import { appMetrics } from "@/data/adminData";

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 28;
  const w = 80;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return (
    <svg width={w} height={h} className="flex-shrink-0">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AppAnalytics() {
  return (
    <AdminLayout title="App Analytics">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Platform Metrics</h2>
        <p className="text-[12px] text-neutral-500">Last 30 days performance overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {appMetrics.map((metric) => (
          <div key={metric.label} data-testid={`metric-${metric.label.toLowerCase().replace(/\s+/g, "-")}`}
            className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-[11px] text-neutral-500 mb-1">{metric.label}</p>
                <p className="text-[22px] font-bold text-neutral-900 dark:text-white leading-tight">{metric.value}</p>
              </div>
              <Sparkline data={metric.sparkline} color={metric.changeType === "up" ? "#22C55E" : "#EF4444"} />
            </div>
            <p className={`text-[12px] font-medium ${metric.changeType === "up" ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>
              {metric.changeType === "up" ? <i className="fa-solid fa-arrow-trend-up mr-1" /> : <i className="fa-solid fa-arrow-trend-down mr-1" />}
              {metric.change}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
        <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Traffic by Platform</h3>
        <div className="flex flex-col gap-3">
          {[
            { platform: "iOS", pct: 52, color: "#6366F1" },
            { platform: "Android", pct: 34, color: "#22C55E" },
            { platform: "Web", pct: 14, color: "#3B82F6" },
          ].map((p) => (
            <div key={p.platform}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[13px] text-neutral-700 dark:text-neutral-300">{p.platform}</span>
                <span className="text-[13px] font-bold text-neutral-900 dark:text-white">{p.pct}%</span>
              </div>
              <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: p.pct + "%", backgroundColor: p.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
