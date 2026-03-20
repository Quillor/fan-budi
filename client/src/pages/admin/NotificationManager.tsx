import { AdminLayout } from "@/components/AdminLayout";
import { scheduledNotifications } from "@/data/adminData";

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  draft: { bg: "bg-neutral-100 dark:bg-neutral-800", text: "text-neutral-600 dark:text-neutral-400" },
  scheduled: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-400" },
  sent: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-600 dark:text-green-400" },
  failed: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-600 dark:text-red-400" },
};

export function NotificationManager() {
  return (
    <AdminLayout title="Notifications">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Notification Manager</h2>
          <p className="text-[12px] text-neutral-500">{scheduledNotifications.length} notifications</p>
        </div>
        <button data-testid="btn-new-notification" className="px-4 py-2 rounded-lg text-[12px] font-semibold bg-violet-600 text-white hover:bg-violet-700 transition-colors">
          <i className="fa-solid fa-plus mr-1" />New
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {scheduledNotifications.map((notif) => {
          const style = STATUS_STYLES[notif.status];
          return (
            <div key={notif.id} data-testid={`notif-${notif.id}`}
              className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{notif.title}</p>
                  <p className="text-[12px] text-neutral-500 mt-0.5">{notif.body}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize flex-shrink-0 ml-2 ${style.bg} ${style.text}`}>
                  {notif.status}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-neutral-500 flex-wrap">
                <span>
                  <i className="fa-solid fa-bullseye mr-1" />
                  {notif.target === "all" ? "All users" : notif.target === "nation" ? notif.targetValue : notif.targetValue}
                </span>
                <span><i className="fa-solid fa-clock mr-1" />{notif.scheduledFor}</span>
                {notif.status === "sent" && (
                  <>
                    <span><i className="fa-solid fa-paper-plane mr-1" />{notif.deliveredCount?.toLocaleString()} delivered</span>
                    <span><i className="fa-solid fa-eye mr-1" />{notif.openRate}% open rate</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
