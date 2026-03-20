import { useState, useMemo } from "react";
import { useParams, useLocation } from "wouter";
import { AdminLayout } from "@/components/AdminLayout";
import { getCreatorById, type CreatorPerformancePoint } from "@/data/adminData";

type TimeRange = "1w" | "30d" | "3m" | "6m" | "1y" | "ytd" | "custom";
type MetricTab = "revenue" | "views" | "posts" | "engagement";

const TIME_LABELS: Record<TimeRange, string> = {
  "1w": "1 Week", "30d": "30 Days", "3m": "3 Months",
  "6m": "6 Months", "1y": "1 Year", "ytd": "Year to Date", "custom": "Custom",
};

const METRIC_CONFIG: Record<MetricTab, { label: string; color: string; format: (v: number) => string }> = {
  revenue: { label: "Revenue", color: "#22C55E", format: (v) => v >= 1000 ? "$" + (v / 1000).toFixed(1) + "K" : "$" + v },
  views: { label: "Views", color: "#3B82F6", format: (v) => v >= 1000 ? (v / 1000).toFixed(1) + "K" : String(v) },
  posts: { label: "Posts", color: "#8B5CF6", format: (v) => String(v) },
  engagement: { label: "Engagement %", color: "#F59E0B", format: (v) => v.toFixed(1) + "%" },
};

function MiniChart({ data, color }: { data: number[]; color: string }) {
  if (data.length < 2) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 120;
  const w = 320;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  const areaPoints = points + ` ${w},${h} 0,${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[120px]" preserveAspectRatio="none">
      <polygon points={areaPoints} fill={color} fillOpacity="0.08" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function filterByTimeRange(data: CreatorPerformancePoint[], range: TimeRange, customStart?: string, customEnd?: string): CreatorPerformancePoint[] {
  const now = new Date(2026, 2, 20);
  let startDate: Date;

  switch (range) {
    case "1w": startDate = new Date(now); startDate.setDate(startDate.getDate() - 7); break;
    case "30d": startDate = new Date(now); startDate.setDate(startDate.getDate() - 30); break;
    case "3m": startDate = new Date(now); startDate.setMonth(startDate.getMonth() - 3); break;
    case "6m": startDate = new Date(now); startDate.setMonth(startDate.getMonth() - 6); break;
    case "1y": startDate = new Date(now); startDate.setFullYear(startDate.getFullYear() - 1); break;
    case "ytd": startDate = new Date(2026, 0, 1); break;
    case "custom":
      if (customStart && customEnd) {
        const s = new Date(customStart);
        const e = new Date(customEnd);
        return data.filter((p) => { const d = new Date(p.date); return d >= s && d <= e; });
      }
      return data;
    default: return data;
  }

  return data.filter((p) => new Date(p.date) >= startDate);
}

export function CreatorDetail() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const creator = getCreatorById(params.id);

  const [timeRange, setTimeRange] = useState<TimeRange>("6m");
  const [metricTab, setMetricTab] = useState<MetricTab>("revenue");
  const [customStart, setCustomStart] = useState("2025-10-01");
  const [customEnd, setCustomEnd] = useState("2026-03-20");

  const filteredHistory = useMemo(() =>
    filterByTimeRange(creator?.performanceHistory ?? [], timeRange, customStart, customEnd),
    [creator, timeRange, customStart, customEnd]
  );

  const chartData = useMemo(() => filteredHistory.map((p) => p[metricTab]), [filteredHistory, metricTab]);
  const periodTotal = useMemo(() => filteredHistory.reduce((s, p) => s + p[metricTab], 0), [filteredHistory, metricTab]);
  const periodAvg = filteredHistory.length > 0 ? periodTotal / filteredHistory.length : 0;

  if (!creator) {
    return (
      <AdminLayout title="Creator Not Found">
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-neutral-400">
          <i className="fa-solid fa-user-slash text-[40px] opacity-30" />
          <p className="text-[14px]">Creator not found</p>
          <button onClick={() => navigate("/admin/creator-monetization")} className="px-4 py-2 rounded-lg text-[12px] font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors">
            Back to Creators
          </button>
        </div>
      </AdminLayout>
    );
  }

  const mc = METRIC_CONFIG[metricTab];

  return (
    <AdminLayout title={creator.name}>
      <button
        data-testid="back-to-creators"
        onClick={() => navigate("/admin/creator-monetization")}
        className="flex items-center gap-1.5 text-[12px] text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors mb-4"
      >
        <i className="fa-solid fa-arrow-left" />
        Back to Creators
      </button>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 mb-5">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={creator.avatar}
            alt=""
            className="w-16 h-16 rounded-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${creator.id}`; }}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[20px] font-bold text-neutral-900 dark:text-white">{creator.name}</h2>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize ${
                creator.type === "athlete"
                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
              }`}>
                {creator.type}
              </span>
            </div>
            <p className="text-[13px] text-neutral-500">{creator.username} · {creator.nation}</p>
            <p className="text-[12px] text-neutral-400 mt-0.5">Joined {creator.joinDate} · Account age: {creator.accountAge} · {creator.followers} followers</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Revenue", value: creator.totalRevenue >= 1000 ? "$" + (creator.totalRevenue / 1000).toFixed(1) + "K" : "$" + creator.totalRevenue, change: "+" + creator.revenueChange + "%", positive: creator.revenueChange > 0 },
            { label: "Monthly Revenue", value: creator.monthlyRevenue >= 1000 ? "$" + (creator.monthlyRevenue / 1000).toFixed(1) + "K" : "$" + creator.monthlyRevenue, change: "+" + creator.revenueChange + "%", positive: creator.revenueChange > 0 },
            { label: "Total Posts", value: String(creator.postsCount), change: creator.postsLast30d + " last 30d", positive: true },
            { label: "Engagement Rate", value: creator.avgEngagementRate + "%", change: "avg", positive: true },
          ].map((m) => (
            <div key={m.label} className="bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-3">
              <p className="text-[11px] text-neutral-500 mb-1">{m.label}</p>
              <p className="text-[18px] font-bold text-neutral-900 dark:text-white leading-tight">{m.value}</p>
              <p className={`text-[11px] mt-0.5 ${m.positive ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>{m.change}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 mb-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white">Performance Over Time</h3>
          <div className="flex gap-1 flex-wrap">
            {(Object.keys(TIME_LABELS) as TimeRange[]).map((tr) => (
              <button
                key={tr}
                data-testid={`timerange-${tr}`}
                onClick={() => setTimeRange(tr)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  timeRange === tr
                    ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                }`}
              >
                {TIME_LABELS[tr]}
              </button>
            ))}
          </div>
        </div>

        {timeRange === "custom" && (
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-[11px] text-neutral-500">From</label>
              <input
                type="date"
                data-testid="custom-start-date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="px-2 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-[12px] text-neutral-900 dark:text-white border-none outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-[11px] text-neutral-500">To</label>
              <input
                type="date"
                data-testid="custom-end-date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="px-2 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-[12px] text-neutral-900 dark:text-white border-none outline-none"
              />
            </div>
          </div>
        )}

        <div className="flex gap-1 mb-4">
          {(Object.keys(METRIC_CONFIG) as MetricTab[]).map((mt) => (
            <button
              key={mt}
              data-testid={`metric-tab-${mt}`}
              onClick={() => setMetricTab(mt)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                metricTab === mt
                  ? "text-white"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
              }`}
              style={metricTab === mt ? { backgroundColor: METRIC_CONFIG[mt].color } : undefined}
            >
              {METRIC_CONFIG[mt].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6 mb-3">
          <div>
            <p className="text-[11px] text-neutral-500">Period Total</p>
            <p className="text-[18px] font-bold text-neutral-900 dark:text-white">{mc.format(periodTotal)}</p>
          </div>
          <div>
            <p className="text-[11px] text-neutral-500">Period Avg</p>
            <p className="text-[18px] font-bold text-neutral-900 dark:text-white">{mc.format(periodAvg)}</p>
          </div>
          <div>
            <p className="text-[11px] text-neutral-500">Data Points</p>
            <p className="text-[18px] font-bold text-neutral-900 dark:text-white">{filteredHistory.length}</p>
          </div>
        </div>

        {chartData.length > 1 ? (
          <div className="border border-neutral-100 dark:border-neutral-800 rounded-lg overflow-hidden">
            <MiniChart data={chartData} color={mc.color} />
          </div>
        ) : (
          <div className="flex items-center justify-center py-10 text-neutral-400 text-[13px]">
            Not enough data for this time range
          </div>
        )}

        {filteredHistory.length > 0 && (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {filteredHistory.slice(-4).reverse().map((pt, i) => (
              <div key={i} className="bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-2.5 text-center">
                <p className="text-[10px] text-neutral-400 mb-0.5">{pt.date}</p>
                <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{mc.format(pt[metricTab])}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
        <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Top Performing Posts</h3>
        <div className="flex flex-col gap-2">
          {creator.topPosts.map((post, i) => (
            <div key={post.id} data-testid={`top-post-${post.id}`}
              className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
              <div className="w-7 h-7 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center text-[11px] font-bold text-neutral-500 flex-shrink-0">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-neutral-900 dark:text-white truncate">{post.title}</p>
                <div className="flex items-center gap-3 mt-0.5 text-[11px] text-neutral-500">
                  <span><i className="fa-solid fa-eye mr-0.5" />{post.views >= 1000 ? (post.views / 1000).toFixed(1) + "K" : post.views}</span>
                  <span><i className="fa-solid fa-heart mr-0.5" />{post.likes >= 1000 ? (post.likes / 1000).toFixed(1) + "K" : post.likes}</span>
                  <span><i className="fa-solid fa-comment mr-0.5" />{post.comments}</span>
                  <span>{post.date}</span>
                </div>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-[14px] font-bold text-green-600 dark:text-green-400">${post.revenue.toFixed(0)}</p>
                <p className="text-[10px] text-neutral-400">revenue</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
