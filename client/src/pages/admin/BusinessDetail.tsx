import { useState, useMemo, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { AdminLayout } from "@/components/AdminLayout";
import {
  getBusinessById, getCreatorById, CATEGORY_LABELS, SUB_ENTITY_TYPE_LABELS,
  type BusinessPerformancePoint, type SponsoredPost, type SubEntity,
} from "@/data/adminData";

type TimeRange = "1w" | "30d" | "3m" | "6m" | "1y" | "ytd" | "custom";
type MetricTab = "spend" | "impressions" | "clicks" | "roi";
type PostTab = "all" | "active" | "paused" | "completed" | "scheduled";
type EntityView = "aggregate" | string;

const TIME_LABELS: Record<TimeRange, string> = {
  "1w": "1 Week", "30d": "30 Days", "3m": "3 Months",
  "6m": "6 Months", "1y": "1 Year", "ytd": "Year to Date", "custom": "Custom",
};

const METRIC_CONFIG: Record<MetricTab, { label: string; color: string; format: (v: number) => string }> = {
  spend: { label: "Spend", color: "#22C55E", format: (v) => v >= 1000 ? "$" + (v / 1000).toFixed(1) + "K" : "$" + v },
  impressions: { label: "Impressions", color: "#3B82F6", format: (v) => v >= 1000000 ? (v / 1000000).toFixed(1) + "M" : v >= 1000 ? (v / 1000).toFixed(1) + "K" : String(v) },
  clicks: { label: "Clicks", color: "#8B5CF6", format: (v) => v >= 1000 ? (v / 1000).toFixed(1) + "K" : String(v) },
  roi: { label: "ROI", color: "#F59E0B", format: (v) => v.toFixed(1) + "x" },
};

const STATUS_STYLES: Record<string, string> = {
  active: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  paused: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  completed: "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400",
  scheduled: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
};

const ENTITY_TYPE_COLORS: Record<string, string> = {
  location: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  brand: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
  franchise: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
  division: "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400",
};

const fmt = (n: number) => n >= 1000000 ? "$" + (n / 1000000).toFixed(1) + "M" : n >= 1000 ? "$" + (n / 1000).toFixed(1) + "K" : "$" + n;
const fmtNum = (n: number) => n >= 1000000 ? (n / 1000000).toFixed(1) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);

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

function filterByTimeRange(data: BusinessPerformancePoint[], range: TimeRange, customStart?: string, customEnd?: string): BusinessPerformancePoint[] {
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

function aggregatePerformance(entities: SubEntity[]): BusinessPerformancePoint[] {
  const dateMap = new Map<string, BusinessPerformancePoint>();
  for (const ent of entities) {
    for (const pt of ent.performanceHistory) {
      const existing = dateMap.get(pt.date);
      if (existing) {
        existing.spend += pt.spend;
        existing.impressions += pt.impressions;
        existing.clicks += pt.clicks;
        existing.conversions += pt.conversions;
        existing.roi = parseFloat(((existing.roi + pt.roi) / 2).toFixed(1));
      } else {
        dateMap.set(pt.date, { ...pt });
      }
    }
  }
  return Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date));
}

function aggregatePosts(entities: SubEntity[]): SponsoredPost[] {
  return entities.flatMap((e) => e.sponsoredPosts);
}

export function BusinessDetail() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const biz = getBusinessById(params.id);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [entityView, setEntityView] = useState<EntityView>("aggregate");
  const [entityDropdownOpen, setEntityDropdownOpen] = useState(false);
  const [timeRange, setTimeRange] = useState<TimeRange>("6m");
  const [metricTab, setMetricTab] = useState<MetricTab>("spend");
  const [customStart, setCustomStart] = useState("2025-10-01");
  const [customEnd, setCustomEnd] = useState("2026-03-20");
  const [postTab, setPostTab] = useState<PostTab>("all");
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const selectedEntity = useMemo(() => {
    if (!biz || entityView === "aggregate") return null;
    return biz.subEntities.find((e) => e.id === entityView) ?? null;
  }, [biz, entityView]);

  const activePerformanceHistory = useMemo(() => {
    if (!biz) return [];
    if (selectedEntity) return selectedEntity.performanceHistory;
    return aggregatePerformance(biz.subEntities);
  }, [biz, selectedEntity]);

  const activePosts = useMemo(() => {
    if (!biz) return [];
    if (selectedEntity) return selectedEntity.sponsoredPosts;
    return aggregatePosts(biz.subEntities);
  }, [biz, selectedEntity]);

  const activeStats = useMemo(() => {
    if (!biz) return { totalSpend: 0, monthlyBudget: 0, spendChange: 0, totalImpressions: 0, totalClicks: 0, avgCtr: 0, activeCampaigns: 0, avgRoi: 0 };
    if (selectedEntity) return {
      totalSpend: selectedEntity.totalSpend, monthlyBudget: selectedEntity.monthlyBudget,
      spendChange: selectedEntity.spendChange, totalImpressions: selectedEntity.totalImpressions,
      totalClicks: selectedEntity.totalClicks, avgCtr: selectedEntity.avgCtr,
      activeCampaigns: selectedEntity.activeCampaigns, avgRoi: selectedEntity.avgRoi,
    };
    return {
      totalSpend: biz.subEntities.reduce((s, e) => s + e.totalSpend, 0),
      monthlyBudget: biz.subEntities.reduce((s, e) => s + e.monthlyBudget, 0),
      spendChange: Math.round(biz.subEntities.reduce((s, e) => s + e.spendChange, 0) / biz.subEntities.length),
      totalImpressions: biz.subEntities.reduce((s, e) => s + e.totalImpressions, 0),
      totalClicks: biz.subEntities.reduce((s, e) => s + e.totalClicks, 0),
      avgCtr: parseFloat((biz.subEntities.reduce((s, e) => s + e.avgCtr, 0) / biz.subEntities.length).toFixed(1)),
      activeCampaigns: biz.subEntities.reduce((s, e) => s + e.activeCampaigns, 0),
      avgRoi: parseFloat((biz.subEntities.reduce((s, e) => s + e.avgRoi, 0) / biz.subEntities.length).toFixed(1)),
    };
  }, [biz, selectedEntity]);

  const filteredHistory = useMemo(() =>
    filterByTimeRange(activePerformanceHistory, timeRange, customStart, customEnd),
    [activePerformanceHistory, timeRange, customStart, customEnd]
  );

  const chartData = useMemo(() => filteredHistory.map((p) => p[metricTab]), [filteredHistory, metricTab]);
  const periodTotal = useMemo(() => filteredHistory.reduce((s, p) => s + p[metricTab], 0), [filteredHistory, metricTab]);
  const periodAvg = filteredHistory.length > 0 ? periodTotal / filteredHistory.length : 0;

  const filteredPosts = useMemo(() => {
    if (postTab === "all") return activePosts;
    return activePosts.filter((p) => p.status === postTab);
  }, [activePosts, postTab]);

  const allTaggedCreatorIds = useMemo(() => {
    const ids = new Set<string>();
    activePosts.forEach((p) => p.taggedCreators.forEach((c) => ids.add(c)));
    return Array.from(ids);
  }, [activePosts]);

  const handleUpload = () => { fileInputRef.current?.click(); };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const entityLabel = selectedEntity ? selectedEntity.name : "All Entities";
      setUploadNotice(`"${file.name}" uploaded for ${entityLabel}. Post is now in Scheduled status.`);
      setTimeout(() => setUploadNotice(null), 5000);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  if (!biz) {
    return (
      <AdminLayout title="Business Not Found">
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-neutral-400">
          <i className="fa-solid fa-building-circle-xmark text-[40px] opacity-30" />
          <p className="text-[14px]">Business not found</p>
          <button data-testid="back-to-businesses-404" onClick={() => navigate("/admin/business-advertisers")} className="px-4 py-2 rounded-lg text-[12px] font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors">
            Back to Businesses
          </button>
        </div>
      </AdminLayout>
    );
  }

  const mc = METRIC_CONFIG[metricTab];
  const entityLabel = selectedEntity ? selectedEntity.name : `All Entities (${biz.subEntities.length})`;

  return (
    <AdminLayout title={biz.name}>
      <button
        data-testid="back-to-businesses"
        onClick={() => navigate("/admin/business-advertisers")}
        className="flex items-center gap-1.5 text-[12px] text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors mb-4"
      >
        <i className="fa-solid fa-arrow-left" />
        Back to Businesses
      </button>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 mb-5">
        <div className="flex items-center gap-4 mb-4">
          <img src={biz.logo} alt="" className="w-16 h-16 rounded-xl object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${biz.id}`; }} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[20px] font-bold text-neutral-900 dark:text-white">{biz.name}</h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
                {CATEGORY_LABELS[biz.category]}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
                <i className="fa-solid fa-shield-halved mr-0.5" />Admin
              </span>
            </div>
            <p className="text-[13px] text-neutral-500">{biz.contactName} · {biz.contactEmail}</p>
            <p className="text-[12px] text-neutral-400 mt-0.5">{biz.nation} · Joined {biz.joinDate} · {biz.accountAge} · {biz.subEntities.length} entities</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 mb-5">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-sitemap text-[13px] text-neutral-400" />
            <h3 className="text-[13px] font-bold text-neutral-900 dark:text-white">Entity Switcher</h3>
          </div>
          <div className="relative">
            <button
              data-testid="entity-switcher-btn"
              onClick={() => setEntityDropdownOpen(!entityDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-[12px] font-semibold text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors min-w-[180px] justify-between"
            >
              <span className="truncate">{entityLabel}</span>
              <i className={`fa-solid fa-chevron-down text-[9px] text-neutral-400 transition-transform ${entityDropdownOpen ? "rotate-180" : ""}`} />
            </button>
            {entityDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-[260px] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg z-20 py-1 max-h-[280px] overflow-y-auto">
                <button
                  data-testid="entity-option-aggregate"
                  onClick={() => { setEntityView("aggregate"); setEntityDropdownOpen(false); }}
                  className={`flex items-center gap-2 w-full text-left px-3 py-2 text-[12px] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors ${
                    entityView === "aggregate" ? "bg-neutral-50 dark:bg-neutral-800 font-bold" : ""
                  }`}
                >
                  <i className="fa-solid fa-layer-group text-[11px] text-neutral-400" />
                  <span className="text-neutral-900 dark:text-white">All Entities (Aggregate)</span>
                  {entityView === "aggregate" && <i className="fa-solid fa-check text-[10px] text-emerald-500 ml-auto" />}
                </button>
                <div className="border-t border-neutral-100 dark:border-neutral-800 my-1" />
                {biz.subEntities.map((ent) => (
                  <button
                    key={ent.id}
                    data-testid={`entity-option-${ent.id}`}
                    onClick={() => { setEntityView(ent.id); setEntityDropdownOpen(false); }}
                    className={`flex items-center gap-2 w-full text-left px-3 py-2 text-[12px] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors ${
                      entityView === ent.id ? "bg-neutral-50 dark:bg-neutral-800 font-bold" : ""
                    }`}
                  >
                    <img src={ent.logo} alt="" className="w-5 h-5 rounded object-cover flex-shrink-0"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${ent.id}`; }} />
                    <div className="flex-1 min-w-0">
                      <span className="text-neutral-900 dark:text-white truncate block">{ent.name}</span>
                      <span className="text-[10px] text-neutral-400">{SUB_ENTITY_TYPE_LABELS[ent.type]} · {ent.region}</span>
                    </div>
                    {!ent.isActive && <span className="text-[9px] px-1 py-0.5 rounded bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">Inactive</span>}
                    {entityView === ent.id && <i className="fa-solid fa-check text-[10px] text-emerald-500 flex-shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {biz.subEntities.map((ent) => (
            <button
              key={ent.id}
              data-testid={`entity-card-${ent.id}`}
              onClick={() => setEntityView(entityView === ent.id ? "aggregate" : ent.id)}
              className={`flex flex-col gap-1.5 p-3 rounded-lg border transition-all text-left ${
                entityView === ent.id
                  ? "border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 ring-1 ring-emerald-400/30"
                  : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 hover:border-neutral-300 dark:hover:border-neutral-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <img src={ent.logo} alt="" className="w-6 h-6 rounded object-cover flex-shrink-0"
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${ent.id}`; }} />
                <span className="text-[12px] font-semibold text-neutral-900 dark:text-white truncate">{ent.name}</span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${ENTITY_TYPE_COLORS[ent.type] || "bg-neutral-100 text-neutral-500"}`}>
                  {SUB_ENTITY_TYPE_LABELS[ent.type]}
                </span>
                {!ent.isActive && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold">Inactive</span>}
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{fmt(ent.totalSpend)}</span>
                <span className="text-[10px] text-neutral-400">{ent.avgRoi}x ROI</span>
              </div>
            </button>
          ))}
        </div>

        {selectedEntity && (
          <div className="mt-3 flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/15 border border-emerald-200 dark:border-emerald-800">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-filter text-[11px] text-emerald-600 dark:text-emerald-400" />
              <span className="text-[12px] text-emerald-700 dark:text-emerald-400">Viewing: <strong>{selectedEntity.name}</strong></span>
              {selectedEntity.address && <span className="text-[11px] text-emerald-600/70 dark:text-emerald-500/70">· {selectedEntity.address}</span>}
            </div>
            <button
              data-testid="clear-entity-filter"
              onClick={() => setEntityView("aggregate")}
              className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-semibold"
            >
              Show All
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Spend", value: fmt(activeStats.totalSpend), change: (activeStats.spendChange > 0 ? "+" : "") + activeStats.spendChange + "%", positive: activeStats.spendChange > 0 },
          { label: "Monthly Budget", value: fmt(activeStats.monthlyBudget), change: activeStats.activeCampaigns + " campaigns", positive: true },
          { label: "Total Impressions", value: fmtNum(activeStats.totalImpressions), change: fmtNum(activeStats.totalClicks) + " clicks", positive: true },
          { label: "Avg ROI", value: activeStats.avgRoi + "x", change: activeStats.avgCtr + "% CTR", positive: activeStats.avgRoi > 2 },
        ].map((m) => (
          <div key={m.label} className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-3">
            <p className="text-[11px] text-neutral-500 mb-1">{m.label}</p>
            <p className="text-[18px] font-bold text-neutral-900 dark:text-white leading-tight">{m.value}</p>
            <p className={`text-[11px] mt-0.5 ${m.positive ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>{m.change}</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 mb-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white">Performance Over Time</h3>
          <div className="flex gap-1 flex-wrap">
            {(Object.keys(TIME_LABELS) as TimeRange[]).map((tr) => (
              <button key={tr} data-testid={`biz-timerange-${tr}`} onClick={() => setTimeRange(tr)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  timeRange === tr ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                }`}>
                {TIME_LABELS[tr]}
              </button>
            ))}
          </div>
        </div>

        {timeRange === "custom" && (
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-[11px] text-neutral-500">From</label>
              <input type="date" data-testid="biz-custom-start" value={customStart} onChange={(e) => setCustomStart(e.target.value)}
                className="px-2 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-[12px] text-neutral-900 dark:text-white border-none outline-none" />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-[11px] text-neutral-500">To</label>
              <input type="date" data-testid="biz-custom-end" value={customEnd} onChange={(e) => setCustomEnd(e.target.value)}
                className="px-2 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-[12px] text-neutral-900 dark:text-white border-none outline-none" />
            </div>
          </div>
        )}

        <div className="flex gap-1 mb-4">
          {(Object.keys(METRIC_CONFIG) as MetricTab[]).map((mt) => (
            <button key={mt} data-testid={`biz-metric-tab-${mt}`} onClick={() => setMetricTab(mt)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                metricTab === mt ? "text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
              }`}
              style={metricTab === mt ? { backgroundColor: METRIC_CONFIG[mt].color } : undefined}>
              {METRIC_CONFIG[mt].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6 mb-3 flex-wrap">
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
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 mb-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white">Sponsored Posts ({activePosts.length})</h3>
          <div className="flex items-center gap-2">
            <button data-testid="upload-post-btn" onClick={handleUpload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors">
              <i className="fa-solid fa-cloud-arrow-up" />
              Upload New Post
            </button>
            <input ref={fileInputRef} type="file" accept="image/*,video/*" className="hidden" onChange={handleFileSelected} data-testid="upload-file-input" />
          </div>
        </div>

        {uploadNotice && (
          <div data-testid="upload-notice" className="flex items-center gap-2 px-4 py-2.5 mb-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <i className="fa-solid fa-circle-check text-green-600 dark:text-green-400" />
            <p className="text-[12px] text-green-700 dark:text-green-400">{uploadNotice}</p>
          </div>
        )}

        <div className="flex gap-1 mb-4 flex-wrap">
          {(["all", "active", "paused", "completed", "scheduled"] as const).map((t) => {
            const count = t === "all" ? activePosts.length : activePosts.filter(p => p.status === t).length;
            return (
              <button key={t} onClick={() => setPostTab(t)} data-testid={`post-filter-${t}`}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize transition-colors ${
                  postTab === t ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
                }`}>
                {t} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2">
          {filteredPosts.map((post) => (
            <div key={post.id} data-testid={`sponsored-post-${post.id}`}
              className="flex items-start gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <p className="text-[13px] font-semibold text-neutral-900 dark:text-white">{post.title}</p>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold capitalize ${STATUS_STYLES[post.status]}`}>
                    {post.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-neutral-500 flex-wrap">
                  <span><i className="fa-solid fa-eye mr-0.5" />{post.impressions >= 1000 ? (post.impressions / 1000).toFixed(1) + "K" : post.impressions}</span>
                  <span><i className="fa-solid fa-mouse-pointer mr-0.5" />{post.clicks >= 1000 ? (post.clicks / 1000).toFixed(1) + "K" : post.clicks}</span>
                  <span><i className="fa-solid fa-percent mr-0.5" />{post.ctr}% CTR</span>
                  <span>{post.datePublished}</span>
                </div>
                {post.taggedCreators.length > 0 && (
                  <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                    <span className="text-[10px] text-neutral-400">Tagged:</span>
                    {post.taggedCreators.map((cid) => {
                      const creator = getCreatorById(cid);
                      return creator ? (
                        <span key={cid} className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                          <img src={creator.avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover"
                            onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${cid}`; }} />
                          {creator.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                )}
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-[14px] font-bold text-green-600 dark:text-green-400">${post.spend.toLocaleString()}</p>
                <p className="text-[10px] text-neutral-400">spend</p>
              </div>
            </div>
          ))}
          {filteredPosts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 gap-2 text-neutral-400">
              <i className="fa-solid fa-rectangle-ad text-[24px] opacity-30" />
              <p className="text-[12px]">No {postTab} posts</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
        <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Tagged Creators ({allTaggedCreatorIds.length})</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {allTaggedCreatorIds.map((cid) => {
            const creator = getCreatorById(cid);
            if (!creator) return null;
            const postsTaggedIn = activePosts.filter((p) => p.taggedCreators.includes(cid)).length;
            return (
              <button key={cid} data-testid={`tagged-creator-${cid}`}
                onClick={() => navigate(`/admin/creator-monetization/${cid}`)}
                className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-left">
                <img src={creator.avatar} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${cid}`; }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-semibold text-neutral-900 dark:text-white">{creator.name}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold capitalize ${
                      creator.type === "athlete" ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
                    }`}>{creator.type}</span>
                  </div>
                  <p className="text-[11px] text-neutral-500">{creator.nation} · {creator.followers} followers</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="text-[13px] font-bold text-neutral-900 dark:text-white">{postsTaggedIn}</p>
                  <p className="text-[10px] text-neutral-400">posts</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
