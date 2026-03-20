import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { postAnalytics } from "@/data/adminData";

export function PostAnalytics() {
  const [sortBy, setSortBy] = useState<"views" | "likes" | "engagementRate">("views");
  const sorted = [...postAnalytics].sort((a, b) => b[sortBy] - a[sortBy]);

  const fmt = (n: number) => n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);

  return (
    <AdminLayout title="Post Analytics">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Top Performing Posts</h2>
          <p className="text-[12px] text-neutral-500">Sorted by {sortBy === "engagementRate" ? "engagement rate" : sortBy}</p>
        </div>
        <div className="flex gap-1.5">
          {(["views", "likes", "engagementRate"] as const).map((s) => (
            <button key={s} onClick={() => setSortBy(s)} data-testid={`sort-${s}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${sortBy === s ? "bg-blue-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {s === "engagementRate" ? "Engagement" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {sorted.map((post, i) => (
          <div key={post.id} data-testid={`post-analytic-${post.id}`}
            className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[12px] font-bold text-blue-600 flex-shrink-0">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-bold text-neutral-900 dark:text-white truncate">{post.title}</p>
                <p className="text-[11px] text-neutral-500">{post.author} · {post.nation} · {post.timestamp}</p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: "Views", value: fmt(post.views), icon: "fa-solid fa-eye" },
                { label: "Likes", value: fmt(post.likes), icon: "fa-solid fa-heart" },
                { label: "Comments", value: fmt(post.comments), icon: "fa-solid fa-comment" },
                { label: "Eng. Rate", value: post.engagementRate + "%", icon: "fa-solid fa-chart-simple" },
              ].map((m) => (
                <div key={m.label} className="text-center">
                  <i className={`${m.icon} text-[10px] text-neutral-400 mb-0.5 block`} />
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
