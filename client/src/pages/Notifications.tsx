import { useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";
import { notifications, Notification } from "@/data/notificationsData";
import { useLanguage } from "@/store/languageStore";

const typeIcon: Record<Notification["type"], { icon: string; color: string }> = {
  follow:  { icon: "fa-solid fa-user-plus",  color: "text-blue-500"   },
  like:    { icon: "fa-solid fa-heart",       color: "text-red-500"    },
  comment: { icon: "fa-solid fa-comment",     color: "text-green-500"  },
  mention: { icon: "fa-solid fa-at",          color: "text-purple-500" },
  nation:  { icon: "fa-solid fa-flag",        color: "text-red-600"    },
  game:    { icon: "fa-solid fa-trophy",      color: "text-amber-500"  },
  system:  { icon: "fa-solid fa-bell",        color: "text-neutral-500"},
};

function NotifItem({ n, onNavigate }: { n: Notification; onNavigate: (href: string) => void }) {
  const { icon, color } = typeIcon[n.type];
  return (
    <button
      onClick={() => onNavigate(n.link)}
      className={`w-full flex items-start gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors text-left ${!n.read ? "bg-red-50/40 dark:bg-red-950/10" : ""}`}
    >
      <div className="relative flex-shrink-0">
        <img
          src={n.avatar}
          alt={n.name}
          className="w-10 h-10 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800"
          onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${n.id}`; }}
        />
        <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white dark:bg-neutral-900 flex items-center justify-center shadow-sm">
          <i className={`${icon} ${color} text-[9px]`} />
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-[13px] leading-snug ${!n.read ? "font-medium text-neutral-900 dark:text-white" : "text-neutral-700 dark:text-neutral-400"}`}>
          {n.text}
        </p>
        <p className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-0.5">{n.time} ago</p>
      </div>
      {!n.read && <span className="w-2 h-2 rounded-full bg-red-600 flex-shrink-0 mt-1.5" />}
    </button>
  );
}

function NotifList({ onNavigate }: { onNavigate: (href: string) => void }) {
  const { t } = useLanguage();
  const unread = notifications.filter((n) => !n.read);
  const earlier = notifications.filter((n) => n.read);

  return (
    <div className="flex flex-col">
      {unread.length > 0 && (
        <>
          <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
            <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t("unread")}</span>
          </div>
          {unread.map((n) => <NotifItem key={n.id} n={n} onNavigate={onNavigate} />)}
        </>
      )}
      {earlier.length > 0 && (
        <>
          <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
            <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t("earlier")}</span>
          </div>
          {earlier.map((n) => <NotifItem key={n.id} n={n} onNavigate={onNavigate} />)}
        </>
      )}
    </div>
  );
}

export function Notifications(): JSX.Element {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  return (
    <>
      {/* ─── MOBILE ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950 pb-[56px]">
        <div className="sticky top-0 z-40 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 h-12">
          <button
            onClick={() => window.history.back()}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
          </button>
          <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{t("notifications")}</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            <i className="fa-solid fa-sliders text-[13px] text-neutral-600 dark:text-neutral-400" />
          </button>
        </div>
        <NotifList onNavigate={navigate} />
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* ─── DESKTOP ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">
            <div className="w-[356px] flex-shrink-0 border-r border-neutral-200 dark:border-neutral-800" />
            <div className="flex-1 min-w-0 overflow-y-auto">
              <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 h-12">
                <button
                  onClick={() => window.history.back()}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
                </button>
                <span className="text-[14px] font-bold text-neutral-950 dark:text-white">{t("notifications")}</span>
                <button
                  className="text-[12px] font-semibold text-red-600 hover:text-red-700 transition-colors"
                >
                  {t("mark_all_read")}
                </button>
              </div>
              <div className="max-w-[696px] mx-auto">
                <NotifList onNavigate={navigate} />
              </div>
            </div>
            <div className="w-[356px] flex-shrink-0 border-l border-neutral-200 dark:border-neutral-800" />
          </div>
        </div>
      </div>
    </>
  );
}
