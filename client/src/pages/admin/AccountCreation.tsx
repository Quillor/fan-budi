import { AdminLayout } from "@/components/AdminLayout";
import { Link } from "wouter";

const ACCOUNT_PAGES = [
  {
    step: "1a",
    label: "Sign Up — Method Selection",
    description: "Google, Apple, or Email sign-up options",
    route: "/login",
    icon: "fa-solid fa-right-to-bracket",
  },
  {
    step: "1b",
    label: "Sign Up — Email & Password",
    description: "Email, password, and confirmation fields",
    route: "/login",
    icon: "fa-solid fa-envelope",
    note: "Click \"Continue with Email\" on step 1a",
  },
  {
    step: "—",
    label: "Forgot Password",
    description: "Password reset request and confirmation state",
    route: "/forgot-password",
    icon: "fa-solid fa-lock",
  },
  {
    step: "2",
    label: "Profile Setup",
    description: "Display name, username, and avatar",
    route: "/onboarding?step=2",
    icon: "fa-solid fa-user",
  },
  {
    step: "3",
    label: "Select Leagues",
    description: "Gallery UI — NHL, NBA, ACC",
    route: "/onboarding?step=3",
    icon: "fa-solid fa-trophy",
  },
  {
    step: "4",
    label: "Select Nations",
    description: "Choose nations with recommendations",
    route: "/onboarding?step=4",
    icon: "fa-solid fa-flag",
  },
  {
    step: "5",
    label: "Recommended Profiles",
    description: "Follow athletes and creators",
    route: "/onboarding?step=5",
    icon: "fa-solid fa-users",
  },
];

export function AccountCreation() {
  return (
    <AdminLayout title="Account Creation">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">User System Pages</h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          All login, sign-up, and onboarding pages. Click any row to preview that step.
        </p>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <table className="w-full text-left" data-testid="account-creation-table">
          <thead>
            <tr className="border-b border-neutral-100 dark:border-neutral-800">
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 w-16">Step</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Page</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 hidden sm:table-cell">Description</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 w-20 text-right">Link</th>
            </tr>
          </thead>
          <tbody>
            {ACCOUNT_PAGES.map((page, i) => (
              <tr
                key={i}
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
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
