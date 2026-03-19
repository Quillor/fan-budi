import { useLocation } from "wouter";

const navItems = [
  { id: "home",    label: "Home",    icon: "fa-solid fa-house",       href: "/",        hasNotification: false, isCenter: false },
  { id: "play",    label: "Play",    icon: "fa-solid fa-circle-play", href: "/play",    hasNotification: false, isCenter: false },
  { id: "center",  label: "",        icon: "fa-solid fa-plus",        href: null,       hasNotification: false, isCenter: true  },
  { id: "games",   label: "Games",   icon: "fa-solid fa-trophy",      href: "/games",   hasNotification: true,  isCenter: false },
  { id: "nations", label: "Nations", icon: "fa-solid fa-users",       href: "/nations", hasNotification: false, isCenter: false },
];

export const MobileNavigationSection = ({ onCreateClick }: { onCreateClick?: () => void }): JSX.Element => {
  const [location, navigate] = useLocation();

  const isActive = (item: (typeof navItems)[number]) => {
    if (!item.href) return false;
    if (item.href === "/")
      return location === "/" || location.startsWith("/post/") || location.startsWith("/profile/");
    return location.startsWith(item.href);
  };

  const handleNav = (item: (typeof navItems)[number]) => {
    if (item.isCenter) { onCreateClick?.(); return; }
    if (item.href) navigate(item.href);
  };

  return (
    <nav className="w-full flex items-center justify-center bg-black">
      <div className="flex w-full max-w-[375px] h-14 items-center justify-around px-2 py-1 bg-black">
        {navItems.map((item) => {
          const active = isActive(item);

          if (item.isCenter) {
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item)}
                className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center border-none cursor-pointer hover:bg-red-700 transition-colors flex-shrink-0 shadow-lg"
                aria-label="Create"
              >
                <i className="fa-solid fa-plus text-white text-[15px]" />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              className={`relative flex flex-col items-center justify-center w-[52px] h-[46px] border-none cursor-pointer p-0 bg-transparent flex-shrink-0 ${
                active ? "border-b-[3px] border-red-400" : ""
              }`}
              onClick={() => handleNav(item)}
              aria-label={item.label}
            >
              <div className="flex items-center justify-center w-9 h-9">
                <i className={`${item.icon} text-[15px] ${active ? "text-white" : "text-white/60"}`} />
              </div>

              {item.hasNotification && (
                <span className="absolute top-0.5 right-1 w-1.5 h-1.5 rounded-full bg-red-400 pointer-events-none" />
              )}

              {item.label && (
                <span className={`text-[7px] leading-none -mt-1.5 ${active ? "text-white font-semibold" : "text-white/60 font-normal"}`}>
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
