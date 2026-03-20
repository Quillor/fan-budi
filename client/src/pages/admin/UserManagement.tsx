import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { adminUsers } from "@/data/adminData";

const STATUS_STYLES: Record<string, string> = {
  active: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  suspended: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  banned: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
};

export function UserManagement() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = adminUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || u.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AdminLayout title="User Management">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white mb-3">Users</h2>
        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-[12px]" />
            <input
              data-testid="user-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-[13px] text-neutral-900 dark:text-white border-none outline-none placeholder:text-neutral-400"
            />
          </div>
          <div className="flex gap-1.5">
            {["all", "active", "suspended", "banned"].map((s) => (
              <button key={s} onClick={() => setStatusFilter(s)} data-testid={`user-filter-${s}`}
                className={`px-3 py-1.5 rounded-full text-[12px] font-semibold capitalize transition-colors ${statusFilter === s ? "bg-violet-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((user) => (
          <div key={user.id} data-testid={`user-row-${user.id}`}
            className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="flex items-center gap-3">
              <img src={user.avatar} alt="" className="w-11 h-11 rounded-full object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[14px] font-bold text-neutral-900 dark:text-white">{user.name}</span>
                  <span className="text-[12px] text-neutral-400">{user.username}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold capitalize ${STATUS_STYLES[user.status]}`}>{user.status}</span>
                </div>
                <div className="flex items-center gap-3 mt-1 text-[11px] text-neutral-500 flex-wrap">
                  <span><i className="fa-solid fa-envelope mr-1" />{user.email}</span>
                  <span><i className="fa-solid fa-calendar mr-1" />Joined {user.joinDate}</span>
                  <span><i className="fa-solid fa-clock mr-1" />{user.lastActive}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  {user.nations.map((n) => (
                    <span key={n} className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">{n}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0 text-right">
                <span className="text-[12px] text-neutral-500"><i className="fa-solid fa-pen-to-square mr-1" />{user.postsCount} posts</span>
                {user.reportsCount > 0 && (
                  <span className="text-[12px] text-red-500"><i className="fa-solid fa-flag mr-1" />{user.reportsCount} reports</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
