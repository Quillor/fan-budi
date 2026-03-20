import { useState } from "react";
import { useLocation } from "wouter";
import { AdminLayout } from "@/components/AdminLayout";
import { businessAdvertisers, CATEGORY_LABELS, type BusinessAdvertiser, type BusinessCategory } from "@/data/adminData";

type SortField = "totalSpend" | "monthlyBudget" | "avgCtr" | "avgRoi";
type CategoryFilter = "all" | BusinessCategory;

const fmt = (n: number) => n >= 1000000 ? "$" + (n / 1000000).toFixed(1) + "M" : n >= 1000 ? "$" + (n / 1000).toFixed(1) + "K" : "$" + n;
const fmtNum = (n: number) => n >= 1000000 ? (n / 1000000).toFixed(1) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);

function BusinessRow({ biz, onClick }: { biz: BusinessAdvertiser; onClick: () => void }) {
  return (
    <button
      data-testid={`business-row-${biz.id}`}
      onClick={onClick}
      className="flex items-center gap-3 w-full text-left px-4 py-3.5 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-sm transition-all group"
    >
      <img
        src={biz.logo}
        alt=""
        className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
        onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${biz.id}`; }}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[14px] font-bold text-neutral-900 dark:text-white">{biz.name}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
            {CATEGORY_LABELS[biz.category]}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-neutral-500 flex-wrap">
          <span>{biz.nation}</span>
          <span>·</span>
          <span>{biz.subEntities.length} entities</span>
          <span>·</span>
          <span>{biz.activeCampaigns} campaigns</span>
          <span>·</span>
          <span>{biz.accountAge} old</span>
        </div>
      </div>

      <div className="hidden sm:grid grid-cols-3 gap-4 flex-shrink-0 text-right">
        <div>
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{fmt(biz.totalSpend)}</p>
          <p className="text-[10px] text-neutral-400">Total Spend</p>
        </div>
        <div>
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{biz.avgCtr}%</p>
          <p className="text-[10px] text-neutral-400">Avg CTR</p>
        </div>
        <div>
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{biz.avgRoi}x</p>
          <p className="text-[10px] text-neutral-400">Avg ROI</p>
        </div>
      </div>

      <div className="sm:hidden flex flex-col items-end flex-shrink-0">
        <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{fmt(biz.totalSpend)}</p>
        <p className="text-[10px] text-neutral-400">{biz.avgRoi}x ROI</p>
      </div>

      <i className="fa-solid fa-chevron-right text-[10px] text-neutral-300 dark:text-neutral-600 group-hover:text-neutral-500 transition-colors flex-shrink-0" />
    </button>
  );
}

export function BusinessAdvertisers() {
  const [, navigate] = useLocation();
  const [sortBy, setSortBy] = useState<SortField>("totalSpend");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [search, setSearch] = useState("");

  const filtered = businessAdvertisers
    .filter((b) => {
      if (categoryFilter !== "all" && b.category !== categoryFilter) return false;
      if (search && !b.name.toLowerCase().includes(search.toLowerCase()) && !b.contactName.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const totalSpend = businessAdvertisers.reduce((s, b) => s + b.totalSpend, 0);
  const totalImpressions = businessAdvertisers.reduce((s, b) => s + b.totalImpressions, 0);
  const activeCampaigns = businessAdvertisers.reduce((s, b) => s + b.activeCampaigns, 0);
  const avgRoi = businessAdvertisers.reduce((s, b) => s + b.avgRoi, 0) / businessAdvertisers.length;

  const categoryOptions: { key: CategoryFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "sports-apparel", label: "Apparel" },
    { key: "food-beverage", label: "F&B" },
    { key: "tech", label: "Tech" },
    { key: "fitness", label: "Fitness" },
    { key: "automotive", label: "Auto" },
    { key: "financial", label: "Finance" },
    { key: "healthcare", label: "Health" },
    { key: "travel", label: "Travel" },
  ];

  return (
    <AdminLayout title="Business Advertisers">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Business Advertisers</h2>
        <p className="text-[12px] text-neutral-500">Ad performance and spend tracking for business partners</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Ad Spend", value: fmt(totalSpend), icon: "fa-solid fa-money-bill-trend-up", color: "#22C55E" },
          { label: "Total Impressions", value: fmtNum(totalImpressions), icon: "fa-solid fa-eye", color: "#3B82F6" },
          { label: "Active Campaigns", value: String(activeCampaigns), icon: "fa-solid fa-bullhorn", color: "#F59E0B" },
          { label: "Avg ROI", value: avgRoi.toFixed(1) + "x", icon: "fa-solid fa-chart-line", color: "#8B5CF6" },
        ].map((m) => (
          <div key={m.label} className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="flex items-center gap-2 mb-2">
              <i className={`${m.icon} text-[13px]`} style={{ color: m.color }} />
              <span className="text-[11px] text-neutral-500">{m.label}</span>
            </div>
            <p className="text-[22px] font-bold text-neutral-900 dark:text-white leading-tight">{m.value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 flex-wrap mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-[12px]" />
          <input
            data-testid="business-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search businesses..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-[13px] text-neutral-900 dark:text-white outline-none placeholder:text-neutral-400 focus:border-neutral-300 dark:focus:border-neutral-700"
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {categoryOptions.map((c) => (
            <button key={c.key} onClick={() => setCategoryFilter(c.key)} data-testid={`business-filter-${c.key}`}
              className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${categoryFilter === c.key ? "bg-emerald-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {([
            { key: "totalSpend" as const, label: "Spend" },
            { key: "avgCtr" as const, label: "CTR" },
            { key: "avgRoi" as const, label: "ROI" },
          ]).map((s) => (
            <button key={s.key} onClick={() => setSortBy(s.key)} data-testid={`business-sort-${s.key}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${sortBy === s.key ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((biz) => (
          <BusinessRow
            key={biz.id}
            biz={biz}
            onClick={() => navigate(`/admin/business-advertisers/${biz.id}`)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-2 text-neutral-400">
            <i className="fa-solid fa-search text-[28px] opacity-30" />
            <p className="text-[13px]">No businesses found</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
