import { useState, useMemo, Fragment } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { Link } from "wouter";

const ACCOUNT_PAGES = [
  {
    category: "Onboarding",
    step: "1a",
    label: "Sign Up — Method Selection",
    description: "Google, Apple, or Email sign-up options",
    route: "/login",
    icon: "fa-solid fa-right-to-bracket",
  },
  {
    category: "Onboarding",
    step: "1b",
    label: "Sign Up — Email & Password",
    description: "Email, password, and confirmation fields",
    route: "/login",
    icon: "fa-solid fa-envelope",
    note: "Click \"Continue with Email\" on step 1a",
  },
  {
    category: "Onboarding",
    step: "—",
    label: "Forgot Password",
    description: "Password reset request and confirmation state",
    route: "/forgot-password",
    icon: "fa-solid fa-lock",
  },
  {
    category: "Onboarding",
    step: "2",
    label: "Profile Setup",
    description: "Display name, username, and avatar",
    route: "/onboarding?step=2",
    icon: "fa-solid fa-user",
  },
  {
    category: "Onboarding",
    step: "3",
    label: "Select Leagues",
    description: "Gallery UI — NHL, NBA, ACC",
    route: "/onboarding?step=3",
    icon: "fa-solid fa-trophy",
  },
  {
    category: "Onboarding",
    step: "4",
    label: "Select Nations",
    description: "Choose nations with recommendations",
    route: "/onboarding?step=4",
    icon: "fa-solid fa-flag",
  },
  {
    category: "Onboarding",
    step: "5",
    label: "Recommended Profiles",
    description: "Follow athletes and creators",
    route: "/onboarding?step=5",
    icon: "fa-solid fa-users",
  },
  {
    category: "404",
    step: "—",
    label: "404 Mini-Game",
    description: "Basketball shooting mini-game for missing routes",
    route: "/this-route-does-not-exist",
    icon: "fa-solid fa-basketball",
  },
];

const CATEGORY_ORDER = ["Onboarding", "404"];

export function AccountCreation() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return ACCOUNT_PAGES;
    return ACCOUNT_PAGES.filter(
      (p) =>
        p.label.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [search]);

  const groupedCategories = useMemo(() => {
    const map = new Map<string, typeof ACCOUNT_PAGES>();
    for (const page of filtered) {
      if (!map.has(page.category)) map.set(page.category, []);
      map.get(page.category)!.push(page);
    }
    return CATEGORY_ORDER.filter((c) => map.has(c)).map((c) => ({ category: c, pages: map.get(c)! }));
  }, [filtered]);

  return (
    <AdminLayout title="User System Pages">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">User System Pages</h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          All login, sign-up, onboarding, and system pages. Click any row to preview.
        </p>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by page name or category…"
          className="w-full max-w-sm px-3 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400 transition"
          data-testid="input-filter-pages"
          list="page-filter-options"
        />
        <datalist id="page-filter-options">
          {ACCOUNT_PAGES.map((p, i) => (
            <option key={i} value={p.label} />
          ))}
          {Array.from(new Set(ACCOUNT_PAGES.map((p) => p.category))).map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <table className="w-full text-left" data-testid="account-creation-table">
          <thead>
            <tr className="border-b border-neutral-100 dark:border-neutral-800">
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 w-32">Category</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Page</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 hidden sm:table-cell">Description</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 w-20 text-right">Link</th>
            </tr>
          </thead>
          <tbody>
            {groupedCategories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-neutral-400 dark:text-neutral-500">
                  No pages match your search.
                </td>
              </tr>
            ) : (
              groupedCategories.map(({ category, pages }) => (
                <Fragment key={category}>
                  <tr className="bg-neutral-50 dark:bg-neutral-800/60">
                    <td colSpan={4} className="px-4 py-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                        {category}
                      </span>
                    </td>
                  </tr>
                  {pages.map((page, i) => (
                    <tr
                      key={`${category}-${i}`}
                      className="border-b border-neutral-50 dark:border-neutral-800/50 last:border-0 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                      data-testid={`account-row-${page.step}`}
                    >
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs font-bold">
                          {page.step}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <i className={`${page.icon} text-neutral-400 dark:text-neutral-500 text-sm w-4 text-center`} />
                          <div>
                            <p className="text-sm font-semibold text-neutral-900 dark:text-white">{page.label}</p>
                            {page.note && (
                              <p className="text-[10px] text-amber-600 dark:text-amber-400 mt-0.5">
                                <i className="fa-solid fa-circle-info mr-1" />{page.note}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">{page.description}</p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link to={page.route}>
                          <span
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                            data-testid={`link-${page.step}`}
                          >
                            Open <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
                          </span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
