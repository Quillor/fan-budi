import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { errorEntries, type ErrorEntry } from "@/data/adminData";

const SEV_STYLES: Record<string, { bg: string; text: string; icon: string }> = {
  critical: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-600 dark:text-red-400", icon: "fa-solid fa-circle-exclamation" },
  warning: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-600 dark:text-amber-400", icon: "fa-solid fa-triangle-exclamation" },
  info: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-400", icon: "fa-solid fa-circle-info" },
};
const STATUS_DOT: Record<string, string> = { open: "#EF4444", resolved: "#22C55E", ignored: "#9CA3AF" };

export function ErrorMonitor() {
  const [errors, setErrors] = useState<ErrorEntry[]>(errorEntries);
  const [sevFilter, setSevFilter] = useState("all");
  const filtered = sevFilter === "all" ? errors : errors.filter((e) => e.severity === sevFilter);
  const critCount = errors.filter((e) => e.severity === "critical" && e.status === "open").length;

  const toggleStatus = (id: string) => {
    setErrors((prev) => prev.map((e) => e.id === id ? { ...e, status: e.status === "open" ? "resolved" : "open" } : e));
  };

  return (
    <AdminLayout title="Error Monitor">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Errors & Exceptions</h2>
          <p className="text-[12px] text-neutral-500">{critCount} critical open · {errors.filter((e) => e.status === "open").length} total open</p>
        </div>
        <div className="flex gap-1.5">
          {["all", "critical", "warning", "info"].map((s) => (
            <button key={s} onClick={() => setSevFilter(s)} data-testid={`err-filter-${s}`}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold capitalize transition-colors ${sevFilter === s ? "bg-orange-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((err) => {
          const sev = SEV_STYLES[err.severity];
          return (
            <div key={err.id} data-testid={`error-row-${err.id}`}
              className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${sev.bg}`}>
                  <i className={`${sev.icon} text-[13px] ${sev.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-neutral-900 dark:text-white break-all">{err.message}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-[11px] text-neutral-500 flex-wrap">
                    <span><i className="fa-solid fa-code mr-1" />{err.source}</span>
                    <span><i className="fa-solid fa-hashtag mr-1" />{err.count} occurrences</span>
                    <span><i className="fa-solid fa-clock mr-1" />{err.lastSeen}</span>
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STATUS_DOT[err.status] }} />
                      {err.status}
                    </span>
                  </div>
                </div>
                <button onClick={() => toggleStatus(err.id)}
                  className={`text-[11px] px-2.5 py-1 rounded-full font-semibold flex-shrink-0 transition-colors ${err.status === "open" ? "bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-100" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:bg-neutral-200"}`}>
                  {err.status === "open" ? "Resolve" : "Reopen"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
