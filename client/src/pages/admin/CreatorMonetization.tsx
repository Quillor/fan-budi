import { useState } from "react";
import { useLocation } from "wouter";
import { AdminLayout } from "@/components/AdminLayout";
import { creatorAccounts, type CreatorAccount } from "@/data/adminData";

type SortField = "totalRevenue" | "monthlyRevenue" | "postsLast30d" | "avgEngagementRate";
type TypeFilter = "all" | "athlete" | "unverified";

const fmt = (n: number) => n >= 1000 ? "$" + (n / 1000).toFixed(1) + "K" : "$" + n;

function CreatorRow({ creator, onClick }: { creator: CreatorAccount; onClick: () => void }) {
  return (
    <button
      data-testid={`creator-row-${creator.id}`}
      onClick={onClick}
      className="flex items-center gap-3 w-full text-left px-4 py-3.5 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-sm transition-all group"
    >
      <img
        src={creator.avatar}
        alt=""
        className="w-11 h-11 rounded-full object-cover flex-shrink-0"
        onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${creator.id}`; }}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[14px] font-bold text-neutral-900 dark:text-white">{creator.name}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold capitalize ${
            creator.type === "athlete"
              ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
              : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
          }`}>
            {creator.type}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-neutral-500 flex-wrap">
          <span>{creator.username}</span>
          <span>·</span>
          <span>{creator.nation}</span>
          <span>·</span>
          <span>{creator.accountAge} old</span>
        </div>
      </div>

      <div className="hidden sm:grid grid-cols-3 gap-4 flex-shrink-0 text-right">
        <div>
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{fmt(creator.totalRevenue)}</p>
          <p className="text-[10px] text-neutral-400">Total Rev</p>
        </div>
        <div>
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{creator.postsLast30d}</p>
          <p className="text-[10px] text-neutral-400">Posts/30d</p>
        </div>
        <div>
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{creator.avgEngagementRate}%</p>
          <p className="text-[10px] text-neutral-400">Engagement</p>
        </div>
      </div>

      <div className="sm:hidden flex flex-col items-end flex-shrink-0">
        <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{fmt(creator.totalRevenue)}</p>
        <p className="text-[10px] text-neutral-400">{creator.postsLast30d} posts/30d</p>
      </div>

      <i className="fa-solid fa-chevron-right text-[10px] text-neutral-300 dark:text-neutral-600 group-hover:text-neutral-500 transition-colors flex-shrink-0" />
    </button>
  );
}

export function CreatorMonetization() {
  const [, navigate] = useLocation();
  const [sortBy, setSortBy] = useState<SortField>("totalRevenue");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [search, setSearch] = useState("");

  const filtered = creatorAccounts
    .filter((c) => {
      if (typeFilter !== "all" && c.type !== typeFilter) return false;
      if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.username.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const totalRevenue = creatorAccounts.reduce((s, c) => s + c.totalRevenue, 0);
  const athleteCount = creatorAccounts.filter((c) => c.type === "athlete").length;
  const unverifiedCount = creatorAccounts.filter((c) => c.type === "unverified").length;

  return (
    <AdminLayout title="Creator Monetization">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Creator Monetization</h2>
        <p className="text-[12px] text-neutral-500">Revenue and activity tracking for athletes and creators</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Creator Revenue", value: fmt(totalRevenue), icon: "fa-solid fa-coins", color: "#22C55E" },
          { label: "Athletes", value: String(athleteCount), icon: "fa-solid fa-medal", color: "#6366F1" },
          { label: "Unverified Creators", value: String(unverifiedCount), icon: "fa-solid fa-user-pen", color: "#F59E0B" },
          { label: "Avg Engagement", value: (creatorAccounts.reduce((s, c) => s + c.avgEngagementRate, 0) / creatorAccounts.length).toFixed(1) + "%", icon: "fa-solid fa-chart-simple", color: "#3B82F6" },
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
            data-testid="creator-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search creators..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-[13px] text-neutral-900 dark:text-white outline-none placeholder:text-neutral-400 focus:border-neutral-300 dark:focus:border-neutral-700"
          />
        </div>
        <div className="flex gap-1.5">
          {(["all", "athlete", "unverified"] as const).map((t) => (
            <button key={t} onClick={() => setTypeFilter(t)} data-testid={`creator-filter-${t}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold capitalize transition-colors ${typeFilter === t ? "bg-green-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {([
            { key: "totalRevenue" as const, label: "Revenue" },
            { key: "postsLast30d" as const, label: "Activity" },
            { key: "avgEngagementRate" as const, label: "Engagement" },
          ]).map((s) => (
            <button key={s.key} onClick={() => setSortBy(s.key)} data-testid={`creator-sort-${s.key}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${sortBy === s.key ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((creator) => (
          <CreatorRow
            key={creator.id}
            creator={creator}
            onClick={() => navigate(`/admin/creator-monetization/${creator.id}`)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-2 text-neutral-400">
            <i className="fa-solid fa-search text-[28px] opacity-30" />
            <p className="text-[13px]">No creators found</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
