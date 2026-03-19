import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { notifications } from "@/data/notificationsData";

/* ── Search dropdown data ── */
const searchRecent = [
  { label: "Caniacs Nation", icon: "fa-solid fa-flag", href: "/nation/caniac-nation" },
  { label: "LeBron James", icon: "fa-solid fa-user", href: "/profile/lebron" },
  { label: "#LetsGoCanes", icon: "fa-solid fa-hashtag", href: "/" },
];
const searchSuggested = [
  { name: "Sebastian Aho", sub: "Caniacs Nation · 1.2M", avatar: "https://assets.nhle.com/mugs/nhl/20242025/CAR/8478427.png", href: "/profile/aho" },
  { name: "Stephen Curry", sub: "Warrior Nation · 3.8M", avatar: "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png", href: "/profile/curry" },
];
const searchTrending = [
  { tag: "#LetsGoCanes", posts: "14.2K posts" },
  { tag: "#LakeShow",    posts: "31.8K posts" },
  { tag: "#NHLPlayoffs", posts: "22.1K posts" },
  { tag: "#MarchMadness",posts: "88.3K posts" },
];

function SearchDropdown({ query, onClose }: { query: string; onClose: () => void }) {
  const [, navigate] = useLocation();
  const go = (href: string) => { navigate(href); onClose(); };

  const filteredSuggested = query.length > 0
    ? searchSuggested.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
    : searchSuggested;

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-2xl border border-neutral-200 z-[110] overflow-hidden max-h-[480px] overflow-y-auto">
      {/* Recent */}
      {!query && (
        <div>
          <div className="px-4 pt-3 pb-1 flex items-center justify-between">
            <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "13px" }}>Recent</span>
            <button className="text-[11px] text-red-500 font-medium">Clear</button>
          </div>
          {searchRecent.map((r) => (
            <button key={r.label} onClick={() => go(r.href)}
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-neutral-50 transition-colors text-left">
              <div className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center flex-shrink-0">
                <i className={`${r.icon} text-[11px] text-neutral-500`} />
              </div>
              <span className="text-[13px] text-neutral-800">{r.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Suggested people */}
      <div>
        <div className="px-4 pt-3 pb-1">
          <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "13px" }}>
            {query ? "Results" : "Suggested"}
          </span>
        </div>
        {filteredSuggested.length === 0 && (
          <p className="px-4 py-2 text-[13px] text-neutral-400">No results for "{query}"</p>
        )}
        {filteredSuggested.map((s) => (
          <button key={s.name} onClick={() => go(s.href)}
            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-neutral-50 transition-colors text-left">
            <img src={s.avatar} alt={s.name} className="w-8 h-8 rounded-full object-cover bg-neutral-100 flex-shrink-0"
              onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${s.name}`; }} />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-neutral-900">{s.name}</p>
              <p className="text-[11px] text-neutral-400 truncate">{s.sub}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Trending — only when no query */}
      {!query && (
        <div className="border-t border-neutral-100 mt-1">
          <div className="px-4 pt-3 pb-1">
            <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif", fontSize: "13px" }}>Trending</span>
          </div>
          {searchTrending.map((t) => (
            <button key={t.tag} onClick={() => go("/")}
              className="w-full flex items-center justify-between px-4 py-2 hover:bg-neutral-50 transition-colors text-left">
              <div>
                <p className="text-[13px] font-bold text-neutral-900">{t.tag}</p>
                <p className="text-[11px] text-neutral-400">{t.posts}</p>
              </div>
              <i className="fa-solid fa-arrow-trend-up text-[11px] text-neutral-300" />
            </button>
          ))}
        </div>
      )}

      {/* See all */}
      <div className="border-t border-neutral-100 px-4 py-2.5">
        <button onClick={() => go("/search")}
          className="w-full text-[13px] font-semibold text-red-600 hover:text-red-700 text-center py-1 transition-colors">
          See all search results
        </button>
      </div>
    </div>
  );
}

const centerNavItems = [
  { icon: "fa-solid fa-house",       label: "Home",    href: "/",        notification: false },
  { icon: "fa-solid fa-circle-play", label: "Play",    href: "/play",    notification: false },
  { icon: "fa-solid fa-trophy",      label: "Games",   href: "/games",   notification: true  },
  { icon: "fa-solid fa-users",       label: "Nations", href: "/nations", notification: false },
];

function NavItem({
  icon, label, notification, active, onClick,
}: {
  icon: string; label: string; notification?: boolean; active?: boolean; onClick?: () => void;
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
      <span className={`text-[7px] font-semibold leading-none mt-0.5 whitespace-nowrap ${active ? "text-red-600" : "text-neutral-500"}`}>
        {label}
      </span>
      {notification && (
        <span className="absolute top-2.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-600 pointer-events-none" />
      )}
    </div>
  );
}

/* ── Notifications dropdown ── */
function NotifDropdown({ onClose, onSeeAll }: { onClose: () => void; onSeeAll: () => void }) {
  const [, navigate] = useLocation();
  const preview = notifications.slice(0, 7);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="absolute right-0 top-full mt-1 w-[380px] bg-white rounded-2xl shadow-xl border border-neutral-200 z-[100] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100">
        <span className="text-[14px] font-bold text-neutral-950">Notifications</span>
        {unreadCount > 0 && (
          <span className="text-[11px] font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
            {unreadCount} new
          </span>
        )}
      </div>

      {/* Notification list */}
      <div className="flex flex-col max-h-[420px] overflow-y-auto">
        {preview.map((n) => (
          <button
            key={n.id}
            onClick={() => { navigate(n.link); onClose(); }}
            className={`w-full flex items-start gap-3 px-4 py-2.5 hover:bg-neutral-50 transition-colors text-left ${!n.read ? "bg-red-50/30" : ""}`}
          >
            <div className="relative flex-shrink-0">
              <img
                src={n.avatar}
                alt={n.name}
                className="w-8 h-8 rounded-full object-cover bg-neutral-100"
                onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${n.id}`; }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-[12px] leading-snug ${!n.read ? "font-medium text-neutral-900" : "text-neutral-600"}`}>
                {n.text}
              </p>
              <p className="text-[10px] text-neutral-400 mt-0.5">{n.time} ago</p>
            </div>
            {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-red-600 flex-shrink-0 mt-1.5" />}
          </button>
        ))}
      </div>

      {/* See all */}
      <div className="border-t border-neutral-100 px-4 py-2.5">
        <button
          onClick={() => { onSeeAll(); onClose(); }}
          className="w-full text-[13px] font-semibold text-red-600 hover:text-red-700 transition-colors text-center py-1"
        >
          See all notifications
        </button>
      </div>
    </div>
  );
}

export function DesktopNav({ onCreateClick }: { onCreateClick?: () => void } = {}) {
  const [location, navigate] = useLocation();
  const [showNotif, setShowNotif] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  /* Close notification dropdown when clicking outside */
  useEffect(() => {
    if (!showNotif) return;
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotif(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showNotif]);

  /* Close search dropdown when clicking outside */
  useEffect(() => {
    if (!showSearch) return;
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showSearch]);

  const isActive = (href: string) => {
    if (href === "/")
      return location === "/" || location.startsWith("/post/") || location.startsWith("/profile/");
    return location.startsWith(href);
  };

  return (
    <header className="w-full h-[72px] bg-white border-b border-neutral-200 flex items-center justify-center">
      <div className="w-full max-w-[1440px] h-full flex items-center px-4 gap-3 min-w-0">

        {/* LEFT — Logo */}
        <div className="w-[356px] flex-shrink-0 flex items-center">
          <button onClick={() => navigate("/")} className="focus:outline-none flex-shrink-0" aria-label="Go to home">
            <img className="h-6 w-auto" alt="FanBudi logo" src="/figmaAssets/fanbudi-logo-onwhite-1.svg" />
          </button>
        </div>

        {/* CENTER — Nav items + search */}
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
          <div ref={searchRef} className="relative flex-1 min-w-0 ml-2">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-50 border transition-colors ${showSearch ? "border-red-300 bg-white" : "border-neutral-200"}`}>
              <i className="fa-solid fa-magnifying-glass text-[12px] text-neutral-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search Fan Budi"
                value={searchQuery}
                onFocus={() => setShowSearch(true)}
                onChange={(e) => { setSearchQuery(e.target.value); setShowSearch(true); }}
                className="flex-1 bg-transparent text-xs text-neutral-950 placeholder-neutral-400 outline-none min-w-0"
              />
              {searchQuery && (
                <button onClick={() => { setSearchQuery(""); }} className="text-neutral-400 hover:text-neutral-700 flex-shrink-0">
                  <i className="fa-solid fa-xmark text-[10px]" />
                </button>
              )}
            </div>
            {showSearch && (
              <SearchDropdown
                query={searchQuery}
                onClose={() => { setShowSearch(false); setSearchQuery(""); }}
              />
            )}
          </div>
          <button
            onClick={onCreateClick}
            className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center flex-shrink-0 ml-1"
            aria-label="Create post"
          >
            <i className="fa-solid fa-plus text-white text-[13px]" />
          </button>
        </div>

        {/* RIGHT — Notifications, Messages, Profile, Settings */}
        <div className="w-[356px] flex-shrink-0 flex items-center justify-end gap-1 h-full">

          {/* Bell — notification dropdown trigger */}
          <div ref={notifRef} className="relative h-full flex items-center">
            <div
              className={`relative flex-shrink-0 cursor-pointer h-full flex flex-col items-center justify-center px-2 min-w-[40px] ${
                showNotif || isActive("/notifications") ? "border-b-[3px] border-red-600" : ""
              }`}
              onClick={() => setShowNotif((v) => !v)}
              role="button"
              aria-label="Notifications"
            >
              <i className={`fa-solid fa-bell text-[16px] ${showNotif || isActive("/notifications") ? "text-red-600" : "text-neutral-600"}`} />
              <span className={`text-[7px] font-semibold leading-none mt-0.5 ${showNotif || isActive("/notifications") ? "text-red-600" : "text-neutral-500"}`}>
                Alerts
              </span>
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-600 pointer-events-none" />
              )}
            </div>
            {showNotif && (
              <NotifDropdown
                onClose={() => setShowNotif(false)}
                onSeeAll={() => navigate("/notifications")}
              />
            )}
          </div>

          {/* Messages */}
          <NavItem
            icon="fa-solid fa-comment"
            label="Messages"
            notification={true}
            active={isActive("/messages")}
            onClick={() => navigate("/messages")}
          />

          <div className="w-px h-5 bg-neutral-200 flex-shrink-0 mx-1" />

          {/* Profile */}
          <button
            onClick={() => navigate("/profile/fanbudi-media")}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0"
            aria-label="Profile"
          >
            <i className="fa-solid fa-circle-user text-[20px] text-neutral-600" />
          </button>

          {/* Settings */}
          <button
            onClick={() => navigate("/settings")}
            className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors flex-shrink-0 ${
              isActive("/settings") ? "bg-red-50" : ""
            }`}
            aria-label="Settings"
          >
            <i className={`fa-solid fa-gear text-[18px] ${isActive("/settings") ? "text-red-600" : "text-neutral-600"}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
