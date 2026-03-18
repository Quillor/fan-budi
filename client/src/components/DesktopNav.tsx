import { useLocation } from "wouter";

const centerNavItems = [
  { icon: "fa-solid fa-house",   label: "Home",    href: "/",        notification: false },
  { icon: "fa-solid fa-play",    label: "Play",    href: "/play",    notification: false },
  { icon: "fa-solid fa-trophy",  label: "Games",   href: "/games",   notification: true  },
  { icon: "fa-solid fa-shield",  label: "Nations", href: "/nations", notification: false },
];

const rightNavItems = [
  { icon: "fa-solid fa-bell",    label: "Notifications", notification: true  },
  { icon: "fa-solid fa-comment", label: "Messages",      notification: true  },
];

function NavItem({
  icon,
  label,
  notification,
  active,
  onClick,
}: {
  icon: string;
  label: string;
  notification?: boolean;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      className={`relative w-10 h-10 flex-shrink-0 cursor-pointer ${
        active ? "border-b-[3px] border-red-600" : ""
      }`}
      onClick={onClick}
      role="button"
      aria-label={label}
    >
      {/* Icon area */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-0 rounded-lg hover:bg-neutral-100 transition-colors pt-1">
        <i
          className={`${icon} text-[15px] ${active ? "text-red-600" : "text-neutral-600"}`}
        />
        <span
          className={`text-[7px] font-semibold leading-none mt-0.5 ${
            active ? "text-red-600" : "text-neutral-500"
          }`}
        >
          {label}
        </span>
      </div>

      {/* Notification dot */}
      {notification && (
        <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-600 pointer-events-none" />
      )}
    </div>
  );
}

export function DesktopNav() {
  const [location, navigate] = useLocation();

  const isActive = (href: string) => {
    if (href === "/")
      return (
        location === "/" ||
        location.startsWith("/post/") ||
        location.startsWith("/profile/")
      );
    return location.startsWith(href);
  };

  return (
    <header className="flex items-center w-full h-[72px] bg-white border-b border-neutral-200 px-4 gap-4">

      {/* LEFT — Logo (340px), aligned with NationsSidebar */}
      <div className="w-[340px] flex-shrink-0 flex items-center">
        <button
          onClick={() => navigate("/")}
          className="focus:outline-none"
          aria-label="Go to home"
        >
          <img
            className="h-[22px] w-auto"
            alt="FanBudi logo"
            src="/figmaAssets/fanbudi-logo-onwhite-1.svg"
          />
        </button>
      </div>

      {/* CENTER — Nav items + search (696px), aligned with feed */}
      <div className="w-[696px] flex-shrink-0 flex items-center gap-2">

        {/* Nav items */}
        {centerNavItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            notification={item.notification}
            active={isActive(item.href)}
            onClick={() => navigate(item.href)}
          />
        ))}

        {/* Search bar */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 px-3 py-[7.5px] rounded-full bg-white border border-neutral-200 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
            <i className="fa-solid fa-magnifying-glass text-[13px] text-neutral-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search"
              className="flex-1 bg-transparent text-sm text-neutral-950 placeholder-neutral-400 outline-none min-w-0 leading-[21px] tracking-[0.07px]"
            />
          </div>
        </div>

        {/* Red create button */}
        <button
          className="w-9 h-9 rounded-full bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center flex-shrink-0"
          aria-label="Create post"
        >
          <i className="fa-solid fa-plus text-white text-[14px]" />
        </button>
      </div>

      {/* RIGHT — Icons (340px), aligned with GamesSidebar */}
      <div className="w-[340px] flex-shrink-0 flex items-center justify-end gap-2">

        {/* Notification + message icons */}
        {rightNavItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            notification={item.notification}
          />
        ))}

        {/* Divider */}
        <div className="w-px h-5 bg-neutral-200 flex-shrink-0 mx-1" />

        {/* User */}
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0"
          aria-label="Profile"
        >
          <i className="fa-solid fa-circle-user text-[20px] text-neutral-600" />
        </button>

        {/* Settings */}
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0"
          aria-label="Settings"
        >
          <i className="fa-solid fa-gear text-[18px] text-neutral-600" />
        </button>
      </div>
    </header>
  );
}
