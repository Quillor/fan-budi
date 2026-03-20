import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { moderationItems, type ModerationItem } from "@/data/adminData";

const REASON_COLORS: Record<string, string> = {
  "Hate speech": "#EF4444", Spam: "#F59E0B", Copyright: "#6366F1",
  Harassment: "#EC4899", Misinformation: "#F97316", Trolling: "#8B5CF6",
  "Graphic content": "#DC2626",
};

function ModerationCard({ item, onAction }: { item: ModerationItem; onAction: (id: string, action: string) => void }) {
  return (
    <div data-testid={`mod-item-${item.id}`} className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
      <div className="flex items-start gap-3 mb-3">
        <img src={item.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[13px] font-bold text-neutral-900 dark:text-white">{item.author}</span>
            <span className="text-[11px] px-1.5 py-0.5 rounded-full font-medium text-white" style={{ backgroundColor: REASON_COLORS[item.reason] || "#6B7280" }}>
              {item.reason}
            </span>
            <span className="text-[11px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 capitalize">{item.type}</span>
          </div>
          <p className="text-[11px] text-neutral-400 mt-0.5">{item.nation} · {item.timestamp}</p>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-red-500 flex-shrink-0">
          <i className="fa-solid fa-flag" />
          <span className="font-bold">{item.reportCount}</span>
        </div>
      </div>

      <p className="text-[13px] text-neutral-700 dark:text-neutral-300 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-3 mb-3">{item.content}</p>

      <div className="flex gap-2">
        <button onClick={() => onAction(item.id, "approve")} className="flex-1 py-2 rounded-lg text-[12px] font-semibold bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors">
          <i className="fa-solid fa-check mr-1" />Approve
        </button>
        <button onClick={() => onAction(item.id, "reject")} className="flex-1 py-2 rounded-lg text-[12px] font-semibold bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
          <i className="fa-solid fa-ban mr-1" />Remove
        </button>
        <button onClick={() => onAction(item.id, "escalate")} className="py-2 px-3 rounded-lg text-[12px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
          <i className="fa-solid fa-arrow-up" />
        </button>
      </div>
    </div>
  );
}

export function ContentModeration() {
  const [items, setItems] = useState<ModerationItem[]>(moderationItems);
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? items : items.filter((i) => i.type === filter);

  const handleAction = (id: string, _action: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <AdminLayout title="Content Moderation">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Moderation Queue</h2>
          <p className="text-[12px] text-neutral-500">{items.length} items pending review</p>
        </div>
        <div className="flex gap-1.5">
          {["all", "post", "comment", "media"].map((f) => (
            <button key={f} onClick={() => setFilter(f)} data-testid={`mod-filter-${f}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold capitalize transition-colors ${filter === f ? "bg-red-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {filtered.map((item) => (
          <ModerationCard key={item.id} item={item} onAction={handleAction} />
        ))}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-2 text-neutral-400">
            <i className="fa-solid fa-shield-halved text-[32px] opacity-30" />
            <p className="text-[13px]">Queue is clear!</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
