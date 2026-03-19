import { useLocation } from "wouter";
import { notifications } from "@/data/notificationsData";

const unreadCount = notifications.filter((n) => !n.read).length;

export const AppHeaderSection = (): JSX.Element => {
  const [, navigate] = useLocation();

  return (
    <header className="flex w-full justify-between px-4 py-0 items-center bg-white dark:bg-neutral-950 border-b border-transparent dark:border-neutral-800 h-10">
      {/* Left: Settings + Search */}
      <div className="inline-flex items-center gap-0">
        <button
          onClick={() => navigate("/settings")}
          className="relative w-10 h-10 bg-transparent rounded-lg p-2.5 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          aria-label="Settings"
        >
          <img className="w-4 h-4 object-contain dark:invert dark:opacity-70" alt="Settings" src="/figmaAssets/pixel-color-override-hack-5.svg" />
        </button>
        <button
          onClick={() => navigate("/search")}
          className="relative w-10 h-10 bg-transparent rounded-lg p-2.5 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          aria-label="Search"
        >
          <img className="w-4 h-4 object-contain dark:invert dark:opacity-70" alt="Search" src="/figmaAssets/pixel-color-override-hack-4.svg" />
        </button>
      </div>

      {/* Center logo */}
      <div className="flex flex-col items-start p-[2.61px]">
        <img
          className="w-[84px] h-[17.82px]"
          alt="Fanbudi logo onwhite"
          src="/figmaAssets/fanbudi-logo-onwhite-1.svg"
        />
      </div>

      {/* Right: Messages + Notifications */}
      <div className="inline-flex items-center justify-end gap-0">
        <div className="relative w-10 h-10">
          <button
            onClick={() => navigate("/messages")}
            className="w-10 h-10 bg-transparent rounded-lg p-2.5 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Messages"
          >
            <img className="w-4 h-4 object-contain dark:invert dark:opacity-70" alt="Messages" src="/figmaAssets/pixel-color-override-hack-6.svg" />
          </button>
          <span className="absolute top-px right-px w-2 h-2 rounded-full bg-red-600" />
        </div>

        <div className="relative w-10 h-10">
          <button
            onClick={() => navigate("/notifications")}
            className="w-10 h-10 bg-transparent rounded-lg p-2.5 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Notifications"
          >
            <img className="w-4 h-4 object-contain dark:invert dark:opacity-70" alt="Notifications" src="/figmaAssets/pixel-color-override-hack-7.svg" />
          </button>
          {unreadCount > 0 && (
            <span className="absolute top-px right-px w-2 h-2 rounded-full bg-red-600" />
          )}
        </div>
      </div>
    </header>
  );
};
