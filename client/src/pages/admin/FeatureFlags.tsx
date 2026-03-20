import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { featureFlags, type FeatureFlag } from "@/data/adminData";

const SCOPE_STYLES: Record<string, string> = {
  global: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  nation: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  beta: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
};

export function FeatureFlags() {
  const [flags, setFlags] = useState<FeatureFlag[]>(featureFlags);
  const [scopeFilter, setScopeFilter] = useState("all");
  const filtered = scopeFilter === "all" ? flags : flags.filter((f) => f.scope === scopeFilter);

  const toggle = (id: string) => {
    setFlags((prev) => prev.map((f) => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  return (
    <AdminLayout title="Feature Flags">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Feature Flags</h2>
          <p className="text-[12px] text-neutral-500">{flags.filter((f) => f.enabled).length} enabled · {flags.filter((f) => !f.enabled).length} disabled</p>
        </div>
        <div className="flex gap-1.5">
          {["all", "global", "nation", "beta"].map((s) => (
            <button key={s} onClick={() => setScopeFilter(s)} data-testid={`ff-filter-${s}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold capitalize transition-colors ${scopeFilter === s ? "bg-teal-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((flag) => (
          <div key={flag.id} data-testid={`ff-row-${flag.id}`}
            className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="flex items-center gap-3">
              <button onClick={() => toggle(flag.id)} data-testid={`ff-toggle-${flag.id}`}
                className={`w-11 h-6 rounded-full flex items-center transition-colors flex-shrink-0 ${flag.enabled ? "bg-green-500 justify-end" : "bg-neutral-300 dark:bg-neutral-700 justify-start"}`}>
                <div className="w-5 h-5 rounded-full bg-white shadow-sm mx-0.5" />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[14px] font-bold text-neutral-900 dark:text-white">{flag.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold capitalize ${SCOPE_STYLES[flag.scope]}`}>{flag.scope}</span>
                </div>
                <p className="text-[12px] text-neutral-500 mt-0.5">{flag.description}</p>
                {flag.nations && flag.nations.length > 0 && (
                  <div className="flex gap-1 mt-1.5 flex-wrap">
                    {flag.nations.map((n) => (
                      <span key={n} className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500">{n}</span>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-[11px] text-neutral-400 flex-shrink-0">{flag.updatedAt}</span>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
