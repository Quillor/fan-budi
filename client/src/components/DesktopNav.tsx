import { useLocation } from "wouter";
import { UserCircleIcon, Settings2Icon } from "lucide-react";

const centerNavItems = [
  { icon: "/figmaAssets/nav-icon-home.png", label: "Home", href: "/", notification: false },
  { icon: "/figmaAssets/nav-icon-play.png", label: "Play", href: "/play", notification: false },
  { icon: "/figmaAssets/nav-icon-3.png", label: "Games", href: "/games", notification: true },
  { icon: "/figmaAssets/nav-icon-4.png", label: "Nations", href: "/nations", notification: false },
];

const rightNavItems = [
  { icon: "/figmaAssets/nav-icon-6.png", label: "Notifications", notification: true },
  { icon: "/figmaAssets/nav-icon-7.png", label: "Messages", notification: true },
];

function NavItem({
  icon,
  label,
  href,
  notification,
  active,
  onClick,
}: {
  icon: string;
  label: string;
  href?: string;
  notification?: boolean;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      className={`relative w-10 h-10 flex-shrink-0 cursor-pointer group ${
        active ? "border-b-[3px] border-red-600" : ""
      }`}
      onClick={onClick}
    >
      {/* Icon button */}
      <div className="absolute inset-0 flex items-center justify-center rounded-lg hover:bg-neutral-100 transition-colors">
        <img
          src={icon}
          alt={label}
          className="w-[18px] h-[18px] object-contain"
          style={{ filter: active ? "invert(20%) sepia(90%) saturate(3000%) hue-rotate(340deg)" : undefined }}
        />
      </div>

      {/* Notification dot */}
      {notification && (
        <div className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-600 flex items-center justify-center pointer-events-none" />
      )}

      {/* Label */}
      <div
        className={`absolute bottom-[4px] left-1/2 -translate-x-1/2 translate-y-1/2 text-[8px] font-semibold whitespace-nowrap leading-none pointer-events-none ${
          active ? "text-red-600" : "text-neutral-500"
        }`}
      >
        {label}
      </div>
    </div>
  );
}

export function DesktopNav() {
  const [location, navigate] = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location === "/" || location.startsWith("/post/") || location.startsWith("/profile/");
    return location.startsWith(href);
  };

  return (
    <header className="flex items-center w-full h-[72px] bg-white border-b border-neutral-200 px-4 gap-4">

      {/* LEFT — Logo, 340px, aligned with NationsSidebar */}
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

      {/* CENTER — Nav items + search, 696px, aligned with feed */}
      <div className="w-[696px] flex-shrink-0 flex items-center gap-2.5">
        {/* Nav items */}
        {centerNavItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            href={item.href}
            notification={item.notification}
            active={isActive(item.href)}
            onClick={() => navigate(item.href)}
          />
        ))}

        {/* Search bar — fills remaining space */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 px-3 py-[7.5px] rounded-full bg-white border border-neutral-200 shadow-[0_1px_2px_0px_rgba(0,0,0,0.05)]">
            <img
              src="/figmaAssets/pixel-color-override-hack.svg"
              alt=""
              className="w-[15px] h-[15px] object-contain flex-shrink-0 opacity-50"
            />
            <input
              type="text"
              placeholder="Search"
              className="flex-1 bg-transparent text-sm text-neutral-950 placeholder-neutral-500 outline-none min-w-0 leading-[21px] tracking-[0.07px]"
            />
          </div>
        </div>

        {/* Red create / post button */}
        <button
          className="w-9 h-9 rounded-full bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center flex-shrink-0"
          aria-label="Create post"
        >
          <img
            src="/figmaAssets/nav-icon-5.png"
            alt="Create"
            className="w-[16px] h-[16px] object-contain brightness-0 invert"
          />
        </button>
      </div>

      {/* RIGHT — Icons, 340px, aligned with GamesSidebar */}
      <div className="w-[340px] flex-shrink-0 flex items-center justify-end gap-3">
        {/* Notification + message icons */}
        <div className="flex items-center">
          {rightNavItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              notification={item.notification}
            />
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-neutral-200 flex-shrink-0" />

        {/* User circle */}
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0"
          aria-label="Profile"
        >
          <UserCircleIcon className="w-6 h-6 text-neutral-600" strokeWidth={1.5} />
        </button>

        {/* Settings */}
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0"
          aria-label="Settings"
        >
          <Settings2Icon className="w-5 h-5 text-neutral-600" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
