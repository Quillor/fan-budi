import { useLocation } from "wouter";
import { AdminLayout } from "@/components/AdminLayout";
import { adminKpiCards } from "@/data/adminData";

export function AdminDashboard() {
  const [, navigate] = useLocation();

  return (
    <AdminLayout title="Admin Dashboard">
      <div className="mb-6">
        <h2 className="text-[20px] font-bold text-neutral-900 dark:text-white mb-1">Overview</h2>
        <p className="text-[13px] text-neutral-500 dark:text-neutral-400">Platform health at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {adminKpiCards.map((card) => (
          <button
            key={card.id}
            data-testid={`kpi-card-${card.id}`}
            onClick={() => navigate(card.route)}
            className="flex flex-col gap-3 p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-md transition-all text-left group"
          >
            <div className="flex items-center justify-between">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: card.color + "15" }}
              >
                <i className={`${card.icon} text-[16px]`} style={{ color: card.color }} />
              </div>
              <i className="fa-solid fa-arrow-right text-[12px] text-neutral-300 dark:text-neutral-600 group-hover:text-neutral-500 dark:group-hover:text-neutral-400 transition-colors" />
            </div>

            <div>
              <p className="text-[12px] text-neutral-500 dark:text-neutral-400 mb-0.5">{card.title}</p>
              <p className="text-[24px] font-bold text-neutral-900 dark:text-white leading-tight">{card.value}</p>
            </div>

            <div className={`text-[12px] font-medium ${
              card.changeType === "up" ? "text-green-600 dark:text-green-400" :
              card.changeType === "down" ? "text-red-500" :
              "text-neutral-500 dark:text-neutral-400"
            }`}>
              {card.changeType === "up" && <i className="fa-solid fa-arrow-trend-up mr-1" />}
              {card.changeType === "down" && <i className="fa-solid fa-arrow-trend-down mr-1" />}
              {card.change}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="flex flex-col gap-2">
            {[
              { label: "Review moderation queue", icon: "fa-solid fa-shield-halved", route: "/admin/moderation", count: "23 pending" },
              { label: "Check critical errors", icon: "fa-solid fa-triangle-exclamation", route: "/admin/errors", count: "2 critical" },
              { label: "Upcoming game schedule", icon: "fa-solid fa-calendar", route: "/admin/games", count: "12 this week" },
              { label: "Send notification", icon: "fa-solid fa-bell", route: "/admin/notifications", count: "2 scheduled" },
            ].map((action) => (
              <button
                key={action.label}
                data-testid={`quick-action-${action.route.split("/").pop()}`}
                onClick={() => navigate(action.route)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left"
              >
                <i className={`${action.icon} text-[14px] text-neutral-400 w-5 text-center`} />
                <span className="text-[13px] text-neutral-700 dark:text-neutral-300 flex-1">{action.label}</span>
                <span className="text-[11px] text-neutral-400 dark:text-neutral-500">{action.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h3 className="text-[14px] font-bold text-neutral-900 dark:text-white mb-4">Platform Status</h3>
          <div className="flex flex-col gap-3">
            {[
              { label: "API Services", status: "Operational", color: "#22C55E" },
              { label: "CDN / Media", status: "Degraded", color: "#F59E0B" },
              { label: "Database", status: "Operational", color: "#22C55E" },
              { label: "Push Notifications", status: "Operational", color: "#22C55E" },
              { label: "Chat / WebSocket", status: "Operational", color: "#22C55E" },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="text-[13px] text-neutral-700 dark:text-neutral-300">{s.label}</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-[12px] font-medium" style={{ color: s.color }}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
