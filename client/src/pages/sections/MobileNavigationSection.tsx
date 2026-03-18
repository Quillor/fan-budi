import { useState } from "react";
import { useLocation } from "wouter";

const navItems = [
  {
    id: "home",
    label: "Home",
    icon: "fa-solid fa-house",
    href: "/",
    hasNotification: false,
    isCenter: false,
  },
  {
    id: "play",
    label: "Play",
    icon: "fa-solid fa-circle-play",
    href: "/play",
    hasNotification: false,
    isCenter: false,
  },
  {
    id: "center",
    label: "",
    icon: "fa-solid fa-plus",
    href: null,
    hasNotification: false,
    isCenter: true,
  },
  {
    id: "games",
    label: "Games",
    icon: "fa-solid fa-trophy",
    href: "/games",
    hasNotification: true,
    isCenter: false,
  },
  {
    id: "nations",
    label: "Nations",
    icon: "fa-solid fa-users",
    href: "/nations",
    hasNotification: false,
    isCenter: false,
  },
];

export const MobileNavigationSection = ({ onCreateClick }: { onCreateClick?: () => void }): JSX.Element => {
  const [location, navigate] = useLocation();
  const [activeItem, setActiveItem] = useState("home");

  const handleNav = (item: (typeof navItems)[number]) => {
    if (item.isCenter) { onCreateClick?.(); return; }
    setActiveItem(item.id);
    if (item.href) navigate(item.href);
  };

  const isActive = (item: (typeof navItems)[number]) =>
    activeItem === item.id ||
    (item.href === "/" &&
      (location === "/" ||
        location.startsWith("/post/") ||
        location.startsWith("/profile/"))) ||
    (item.href && item.href !== "/" && location.startsWith(item.href));

  return (
    <nav className="w-full flex items-center justify-center bg-black">
      <div className="flex w-full max-w-[375px] h-14 items-center justify-between px-4 py-2 bg-black">
        {navItems.map((item) => {
          const active = isActive(item);

          if (item.isCenter) {
            return (
              <button
                key={item.id}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border-none cursor-pointer hover:bg-white/20 transition-colors"
                aria-label="Create"
              >
                <i className={`${item.icon} text-white text-[14px]`} />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              className={`relative flex flex-col items-center justify-center w-[46px] h-[46px] border-none cursor-pointer p-0 bg-transparent ${
                active ? "border-b-[3px] border-red-400" : ""
              }`}
              onClick={() => handleNav(item)}
              aria-label={item.label}
            >
              <div className="flex items-center justify-center w-10 h-10">
                <i
                  className={`${item.icon} text-[16px] ${active ? "text-white" : "text-white/60"}`}
                />
              </div>

              {/* Notification dot */}
              {item.hasNotification && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-400 pointer-events-none" />
              )}

              {item.label && (
                <span
                  className={`text-[8px] leading-none -mt-1 ${
                    active ? "text-white font-semibold" : "text-white/60 font-normal"
                  }`}
                >
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
