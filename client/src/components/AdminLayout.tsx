import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ADMIN_NAV_GROUPS } from "@/data/adminData";

export function AdminLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <header className="sticky top-0 z-40 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-4 h-14 flex items-center gap-3">
        <button
          data-testid="admin-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-[18px] text-neutral-700 dark:text-neutral-300`} />
        </button>

        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center flex-shrink-0">
            <i className="fa-solid fa-shield-halved text-white text-[12px]" />
          </div>
          <h1 className="text-[15px] font-bold text-neutral-900 dark:text-white truncate">{title}</h1>
        </div>

        <Link to="/">
          <span className="text-[12px] text-neutral-500 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400 transition-colors whitespace-nowrap" data-testid="admin-back-to-app">
            <i className="fa-solid fa-arrow-left mr-1" />Back to App
          </span>
        </Link>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex" onClick={() => setMenuOpen(false)}>
          <div
            className="w-72 max-w-[80vw] bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 h-full overflow-y-auto shadow-xl animate-in slide-in-from-left duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-5 border-b border-neutral-100 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
                  <i className="fa-solid fa-shield-halved text-white text-[14px]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-neutral-900 dark:text-white">FanBudi Admin</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Internal Dashboard</p>
                </div>
              </div>
            </div>

            <nav className="py-1">
              {ADMIN_NAV_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="px-5 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    {group.label}
                  </p>
                  {group.items.map((item) => {
                    const isActive = location === item.route;
                    return (
                      <Link key={item.route} to={item.route}>
                        <div
                          data-testid={`admin-nav-${item.route.split("/").pop()}`}
                          className={`flex items-center gap-3 px-4 py-2 mx-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                            isActive
                              ? "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400"
                              : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white"
                          }`}
                        >
                          <i className={`${item.icon} w-5 text-center text-[13px]`} />
                          {item.label}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>

          <div className="flex-1 bg-black/40" />
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-5">
        {children}
      </main>
    </div>
  );
}
