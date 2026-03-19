import { useLocation } from "wouter";

const centerNavItems = [
  { icon: "fa-solid fa-house",       label: "Home",    href: "/",        notification: false },
  { icon: "fa-solid fa-circle-play", label: "Play",    href: "/play",    notification: false },
  { icon: "fa-solid fa-trophy",      label: "Games",   href: "/games",   notification: true  },
  { icon: "fa-solid fa-users",       label: "Nations", href: "/nations", notification: false },
];

const rightNavItems = [
  { icon: "fa-solid fa-bell",    label: "Notifications", href: null,         notification: true  },
  { icon: "fa-solid fa-comment", label: "Messages",      href: "/messages",  notification: true  },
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
      className={`relative flex-shrink-0 cursor-pointer h-full flex flex-col items-center justify-center px-2 min-w-[40px] ${
        active ? "border-b-[3px] border-red-600" : ""
      }`}
      onClick={onClick}
      role="button"
      aria-label={label}
    >
      <i className={`${icon} text-[16px] ${active ? "text-red-600" : "text-neutral-600"}`} />
      <span
        className={`text-[7px] font-semibold leading-none mt-0.5 whitespace-nowrap ${
          active ? "text-red-600" : "text-neutral-500"
        }`}
      >
        {label}
      </span>
      {notification && (
        <span className="absolute top-2.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-600 pointer-events-none" />
      )}
    </div>
  );
}

export function DesktopNav({ onCreateClick }: { onCreateClick?: () => void } = {}) {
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
    /* Full-width bar, 72px tall */
    <header className="w-full h-[72px] bg-white border-b border-neutral-200 flex items-center justify-center">
      {/* Inner content constrained to 1440px */}
      <div className="w-full max-w-[1440px] h-full flex items-center px-4 gap-3 min-w-0">

        {/* LEFT — Logo (aligns with left sidebar ≈ 356px) */}
        <div className="w-[356px] flex-shrink-0 flex items-center">
          <button
            onClick={() => navigate("/")}
            className="focus:outline-none flex-shrink-0"
            aria-label="Go to home"
          >
            <img
              className="h-6 w-auto"
              alt="FanBudi logo"
              src="/figmaAssets/fanbudi-logo-onwhite-1.svg"
            />
          </button>
        </div>

        {/* CENTER — Nav items + search (fills center column ≈ 696px) */}
        <div className="flex-1 flex items-center gap-1 min-w-0 h-full">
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
          <div className="flex-1 min-w-0 ml-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-50 border border-neutral-200">
              <i className="fa-solid fa-magnifying-glass text-[12px] text-neutral-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search Fan Budi"
                className="flex-1 bg-transparent text-xs text-neutral-950 placeholder-neutral-400 outline-none min-w-0"
              />
            </div>
          </div>

          {/* Red create button */}
          <button
            onClick={onCreateClick}
            className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center flex-shrink-0 ml-1"
            aria-label="Create post"
          >
            <i className="fa-solid fa-plus text-white text-[13px]" />
          </button>
        </div>

        {/* RIGHT — Icons (aligns with right sidebar ≈ 356px) */}
        <div className="w-[356px] flex-shrink-0 flex items-center justify-end gap-1 h-full">
          {rightNavItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              notification={item.notification}
              active={item.href ? isActive(item.href) : false}
              onClick={item.href ? () => navigate(item.href!) : undefined}
            />
          ))}

          <div className="w-px h-5 bg-neutral-200 flex-shrink-0 mx-1" />

          <button
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0"
            aria-label="Profile"
          >
            <i className="fa-solid fa-circle-user text-[20px] text-neutral-600" />
          </button>

          <button
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0"
            aria-label="Settings"
          >
            <i className="fa-solid fa-gear text-[18px] text-neutral-600" />
          </button>
        </div>
      </div>
    </header>
  );
}
