import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { notifications } from "@/data/notificationsData";
import { useLanguage } from "@/store/languageStore";
import { useUser } from "@/store/userStore";

/* ── Search dropdown data ── */
const searchRecent = [
  { label: "Caniacs Nation", icon: "fa-solid fa-flag", href: "/nation/caniac-nation" },
  { label: "LeBron James", icon: "fa-solid fa-user", href: "/search?q=LeBron+James" },
  { label: "#LetsGoCanes", icon: "fa-solid fa-hashtag", href: "/" },
];
const searchSuggested = [
  { name: "Sebastian Aho", sub: "Caniacs Nation · 1.2M", avatar: "https://assets.nhle.com/mugs/nhl/20242025/CAR/8478427.png", href: "/search?q=Sebastian+Aho" },
  { name: "Stephen Curry", sub: "Warrior Nation · 3.8M", avatar: "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png", href: "/search?q=Stephen+Curry" },
];
const searchTrending = [
  { tag: "#LetsGoCanes", posts: "14.2K posts" },
  { tag: "#LakeShow",    posts: "31.8K posts" },
  { tag: "#NHLPlayoffs", posts: "22.1K posts" },
  { tag: "#MarchMadness",posts: "88.3K posts" },
];

function SearchDropdown({ query, onClose }: { query: string; onClose: () => void }) {
  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const go = (href: string) => { if (href !== "#") navigate(href); onClose(); };

  const filteredSuggested = query.length > 0
    ? searchSuggested.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
    : searchSuggested;

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-700 z-[110] overflow-hidden max-h-[480px] overflow-y-auto">
      {!query && (
        <div>
          <div className="px-4 pt-3 pb-1 flex items-center justify-between">
            <span className="text-[13px] font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif" }}>{t("recent_search")}</span>
            <button className="text-[11px] text-red-500 font-medium">{t("see_all")}</button>
          </div>
          {searchRecent.map((r) => (
            <button key={r.label} onClick={() => go(r.href)}
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left">
              <div className="w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0">
                <i className={`${r.icon} text-[11px] text-neutral-500 dark:text-neutral-400`} />
              </div>
              <span className="text-[13px] text-neutral-800 dark:text-neutral-200">{r.label}</span>
            </button>
          ))}
        </div>
      )}

      <div>
        <div className="px-4 pt-3 pb-1">
          <span className="text-[13px] font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif" }}>
            {query ? t("see_all_results") : t("suggested")}
          </span>
        </div>
        {filteredSuggested.length === 0 && (
          <p className="px-4 py-2 text-[13px] text-neutral-400">No results for "{query}"</p>
        )}
        {filteredSuggested.map((s) => (
          <button key={s.name} onClick={() => go(s.href)}
            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left">
            <img src={s.avatar} alt={s.name} className="w-8 h-8 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800 flex-shrink-0"
              onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${s.name}`; }} />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-neutral-900 dark:text-white">{s.name}</p>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 truncate">{s.sub}</p>
            </div>
          </button>
        ))}
      </div>

      {!query && (
        <div className="border-t border-neutral-100 dark:border-neutral-800 mt-1">
          <div className="px-4 pt-3 pb-1">
            <span className="text-[13px] font-bold text-red-600 uppercase tracking-wider" style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif" }}>{t("trending")}</span>
          </div>
          {searchTrending.map((t2) => (
            <button key={t2.tag} onClick={() => go("/")}
              className="w-full flex items-center justify-between px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left">
              <div>
                <p className="text-[13px] font-bold text-neutral-900 dark:text-white">{t2.tag}</p>
                <p className="text-[11px] text-neutral-400 dark:text-neutral-500">{t2.posts}</p>
              </div>
              <i className="fa-solid fa-arrow-trend-up text-[11px] text-neutral-300 dark:text-neutral-600" />
            </button>
          ))}
        </div>
      )}

      <div className="border-t border-neutral-100 dark:border-neutral-800 px-4 py-2.5">
        <button onClick={() => go("/search")}
          className="w-full text-[13px] font-semibold text-red-600 hover:text-red-700 text-center py-1 transition-colors">
          {t("see_all_results")}
        </button>
      </div>
    </div>
  );
}

/* ── Notifications dropdown ── */
function NotifDropdown({ onClose, onSeeAll }: { onClose: () => void; onSeeAll: () => void }) {
  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const preview = notifications.slice(0, 7);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="absolute right-0 top-full mt-1 w-[380px] bg-white dark:bg-neutral-900 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-700 z-[100] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <span className="text-[14px] font-bold text-neutral-950 dark:text-white">{t("notifications")}</span>
        {unreadCount > 0 && (
          <span className="text-[11px] font-semibold text-red-600 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-full">
            {unreadCount} {t("new")}
          </span>
        )}
      </div>

      <div className="flex flex-col max-h-[420px] overflow-y-auto">
        {preview.map((n) => (
          <button
            key={n.id}
            onClick={() => { navigate(n.link); onClose(); }}
            className={`w-full flex items-start gap-3 px-4 py-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left ${!n.read ? "bg-red-50/30 dark:bg-red-950/10" : ""}`}
          >
            <div className="relative flex-shrink-0">
              <img
                src={n.avatar}
                alt={n.name}
                className="w-8 h-8 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800"
                onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${n.id}`; }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-[12px] leading-snug ${!n.read ? "font-medium text-neutral-900 dark:text-white" : "text-neutral-600 dark:text-neutral-400"}`}>
                {n.text}
              </p>
              <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-0.5">{n.time} ago</p>
            </div>
            {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-red-600 flex-shrink-0 mt-1.5" />}
          </button>
        ))}
      </div>

      <div className="border-t border-neutral-100 dark:border-neutral-800 px-4 py-2.5">
        <button
          onClick={() => { onSeeAll(); onClose(); }}
          className="w-full text-[13px] font-semibold text-red-600 hover:text-red-700 transition-colors text-center py-1"
        >
          {t("see_all_notifications")}
        </button>
      </div>
    </div>
  );
}

/* ── Nav item ── */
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
      data-testid={`nav-item-${label.toLowerCase()}`}
    >
      <i className={`${icon} text-[16px] ${active ? "text-red-600" : "text-neutral-600 dark:text-neutral-400"}`} />
      <span className={`text-[7px] font-semibold leading-none mt-0.5 whitespace-nowrap ${active ? "text-red-600" : "text-neutral-500 dark:text-neutral-500"}`}>
        {label}
      </span>
      {notification && (
        <span className="absolute top-2.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-600 pointer-events-none" />
      )}
    </div>
  );
}

/* ── Compact search icon + overlay expansion ── */
function CompactSearch({ t }: { t: (k: string) => string }) {
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const openSearch = () => {
    setOpen(true);
    setShowDropdown(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const closeSearch = () => {
    setOpen(false);
    setShowDropdown(false);
    setQuery("");
  };

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeSearch(); };
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) closeSearch();
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  if (!open) {
    return (
      <button
        onClick={openSearch}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0"
        aria-label={t("search_fn")}
        data-testid="button-search-compact"
      >
        <i className="fa-solid fa-magnifying-glass text-[15px] text-neutral-600 dark:text-neutral-400" />
      </button>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute left-0 right-0 top-0 bottom-0 z-[120] flex items-center px-4 bg-white dark:bg-neutral-950"
    >
      <div className="relative flex-1 flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-50 dark:bg-neutral-900 border border-red-300 dark:border-red-700">
        <i className="fa-solid fa-magnifying-glass text-[12px] text-neutral-400 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          placeholder={t("search_fn")}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShowDropdown(true); }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && query.trim()) {
              navigate(`/search?q=${encodeURIComponent(query.trim())}`);
              closeSearch();
            }
          }}
          className="flex-1 bg-transparent text-xs text-neutral-950 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 outline-none min-w-0"
          data-testid="input-search-compact"
        />
        <button
          onClick={closeSearch}
          className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300 flex-shrink-0 w-6 h-6 flex items-center justify-center"
          aria-label="Close search"
          data-testid="button-search-close"
        >
          <i className="fa-solid fa-xmark text-[12px]" />
        </button>
        {showDropdown && (
          <SearchDropdown
            query={query}
            onClose={closeSearch}
          />
        )}
      </div>
    </div>
  );
}

export function DesktopNav({ onCreateClick }: { onCreateClick?: () => void } = {}) {
  const [location, navigate] = useLocation();
  const { t } = useLanguage();
  const { user } = useUser();
  const [showNotif, setShowNotif] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (!showNotif) return;
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showNotif]);

  useEffect(() => {
    if (!showSearch) return;
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowSearch(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showSearch]);

  useEffect(() => {
    if (!showSearch) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") { setShowSearch(false); setSearchQuery(""); } };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [showSearch]);

  const isActive = (href: string) => {
    if (href === "/") return location === "/" || location.startsWith("/post/") || location.startsWith("/profile/");
    return location.startsWith(href);
  };

  const centerNavItems = [
    { icon: "fa-solid fa-house",       label: t("home"),    href: "/",        notification: false },
    { icon: "fa-solid fa-circle-play", label: t("play"),    href: "/play",    notification: false },
    { icon: "fa-solid fa-trophy",      label: t("games"),   href: "/games",   notification: true  },
    { icon: "fa-solid fa-users",       label: t("nations"), href: "/nations", notification: false },
  ];

  return (
    <header className="w-full h-[72px] bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
      <div className="w-full max-w-[1440px] h-full flex items-center px-4 gap-3 min-w-0">

        {/* LEFT — Logo */}
        <div className="w-[200px] nav-wide:w-[356px] flex-shrink-0 flex items-center">
          <button onClick={() => navigate("/")} className="focus:outline-none flex-shrink-0" aria-label="Go to home" data-testid="button-logo-home">
            <img className="h-6 w-auto" alt="FanBudi logo" src="/figmaAssets/fanbudi-logo-onwhite-1.svg" />
          </button>
        </div>

        {/* CENTER — Nav items + search */}
        <div className="relative flex-1 flex items-center gap-1 min-w-0 h-full">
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

          {/* Inline search — shown at nav-wide (1200px+) */}
          <div ref={searchRef} className="relative flex-1 min-w-0 ml-2 hidden nav-wide:flex items-center">
            <div className={`w-full flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-50 dark:bg-neutral-900 border transition-colors ${showSearch ? "border-red-300 dark:border-red-700 bg-white dark:bg-neutral-800" : "border-neutral-200 dark:border-neutral-700"}`}>
              <i className="fa-solid fa-magnifying-glass text-[12px] text-neutral-400 flex-shrink-0" />
              <input
                type="text"
                placeholder={t("search_fn")}
                value={searchQuery}
                onFocus={() => setShowSearch(true)}
                onChange={(e) => { setSearchQuery(e.target.value); setShowSearch(true); }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchQuery.trim()) {
                    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                    setShowSearch(false);
                  }
                }}
                className="flex-1 bg-transparent text-xs text-neutral-950 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 outline-none min-w-0"
                data-testid="input-search-inline"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300 flex-shrink-0" data-testid="button-search-clear">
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

          {/* Compact search icon — shown below nav-wide (1200px) */}
          <div className="nav-wide:hidden flex items-center ml-1">
            <CompactSearch t={t} />
          </div>

          <button
            onClick={onCreateClick}
            className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center flex-shrink-0 ml-1"
            aria-label={t("create")}
            data-testid="button-create"
          >
            <i className="fa-solid fa-plus text-white text-[13px]" />
          </button>
        </div>

        {/* RIGHT — Notifications, Messages, Profile, Settings */}
        <div className="w-[200px] nav-wide:w-[356px] flex-shrink-0 flex items-center justify-end gap-1 h-full">
          <div ref={notifRef} className="relative h-full flex items-center">
            <div
              className={`relative flex-shrink-0 cursor-pointer h-full flex flex-col items-center justify-center px-2 min-w-[40px] ${
                showNotif || isActive("/notifications") ? "border-b-[3px] border-red-600" : ""
              }`}
              onClick={() => setShowNotif((v) => !v)}
              role="button"
              aria-label={t("alerts")}
              data-testid="button-notifications"
            >
              <i className={`fa-solid fa-bell text-[16px] ${showNotif || isActive("/notifications") ? "text-red-600" : "text-neutral-600 dark:text-neutral-400"}`} />
              <span className={`text-[7px] font-semibold leading-none mt-0.5 ${showNotif || isActive("/notifications") ? "text-red-600" : "text-neutral-500 dark:text-neutral-500"}`}>
                {t("alerts")}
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

          <NavItem
            icon="fa-solid fa-comment"
            label={t("messages")}
            notification={true}
            active={isActive("/messages")}
            onClick={() => navigate("/messages")}
          />

          <div className="w-px h-5 bg-neutral-200 dark:bg-neutral-700 flex-shrink-0 mx-1" />

          <button
            onClick={() => navigate("/profile/brandon-hayes")}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0 overflow-hidden"
            aria-label={t("profile")}
            data-testid="button-profile"
          >
            <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
          </button>

          <button
            onClick={() => navigate("/settings")}
            className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0 ${
              isActive("/settings") ? "bg-red-50 dark:bg-red-950/30" : ""
            }`}
            aria-label={t("settings")}
            data-testid="button-settings"
          >
            <i className={`fa-solid fa-gear text-[18px] ${isActive("/settings") ? "text-red-600" : "text-neutral-600 dark:text-neutral-400"}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
