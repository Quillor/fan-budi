import { AdminLayout } from "@/components/AdminLayout";
import { onboardingFunnel } from "@/data/adminData";

export function OnboardingFunnel() {
  const maxUsers = onboardingFunnel[0].users;
  const completionRate = Math.round((onboardingFunnel[onboardingFunnel.length - 1].users / maxUsers) * 100);

  return (
    <AdminLayout title="Onboarding Funnel">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-neutral-900 dark:text-white">Onboarding Funnel</h2>
        <p className="text-[12px] text-neutral-500">Last 30 days · {completionRate}% overall completion</p>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 mb-5">
        <div className="flex flex-col gap-4">
          {onboardingFunnel.map((step, i) => {
            const pct = Math.round((step.users / maxUsers) * 100);
            const barColor = i === 0 ? "#6366F1" : i === onboardingFunnel.length - 1 ? "#22C55E" : "#3B82F6";
            return (
              <div key={step.name} data-testid={`funnel-step-${i}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[11px] font-bold text-neutral-500">{i + 1}</div>
                    <span className="text-[13px] font-medium text-neutral-900 dark:text-white">{step.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[14px] font-bold text-neutral-900 dark:text-white">{step.users.toLocaleString()}</span>
                    {step.dropoff > 0 && (
                      <span className="text-[11px] text-red-500 font-medium">-{step.dropoff}%</span>
                    )}
                  </div>
                </div>
                <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: pct + "%", backgroundColor: barColor }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: "Biggest Drop-off", value: "Day 7 Return", detail: "-30% lose users", color: "#EF4444" },
          { label: "Best Conversion", value: "Nation Joined", detail: "83% of profile setups", color: "#22C55E" },
          { label: "Avg. Time to First Post", value: "2h 14m", detail: "After joining nation", color: "#3B82F6" },
        ].map((insight) => (
          <div key={insight.label} className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="text-[11px] text-neutral-500 mb-1">{insight.label}</p>
            <p className="text-[16px] font-bold text-neutral-900 dark:text-white">{insight.value}</p>
            <p className="text-[12px] mt-0.5" style={{ color: insight.color }}>{insight.detail}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
