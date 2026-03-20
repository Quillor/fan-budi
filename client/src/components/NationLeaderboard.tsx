import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { getLeaderboard, formatPoints, LeaderboardEntry } from "@/data/leaderboard";

const RANK_MEDAL = ["🥇", "🥈", "🥉"];

function BadgePill({ icon, label }: { icon: string; label: string }) {
  const iconMap: Record<string, string> = {
    trophy:  "fa-solid fa-trophy",
    fire:    "fa-solid fa-fire",
    comment: "fa-solid fa-comment",
    star:    "fa-solid fa-star",
    bolt:    "fa-solid fa-bolt",
    flag:    "fa-solid fa-flag",
  };
  const faClass = iconMap[icon] ?? "fa-solid fa-star";

  return (
    <span className="inline-flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg px-1.5 py-0.5">
      <i className={`${faClass} text-[9px] text-neutral-500 dark:text-neutral-400`} />
      <span className="text-[11px] text-neutral-700 dark:text-neutral-300 font-medium tracking-wide whitespace-nowrap">
        {label}
      </span>
    </span>
  );
}

function LeaderRow({
  entry,
  rank,
  primaryColor,
  isHighlighted,
}: {
  entry: LeaderboardEntry;
  rank: number;
  primaryColor: string;
  isHighlighted?: boolean;
}) {
  const isTop3 = rank <= 3;
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isHighlighted && rowRef.current) {
      setTimeout(() => {
        rowRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 400);
    }
  }, [isHighlighted]);

  return (
    <Link to={`/profile/${entry.userId}`}>
      <div
        ref={rowRef}
        data-user-id={entry.userId}
        className={`flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer ${isTop3 ? "bg-white dark:bg-neutral-950" : ""} ${isHighlighted ? "ring-2 ring-amber-400 dark:ring-amber-500 bg-amber-50/60 dark:bg-amber-900/20 rounded-lg" : ""}`}>

        {/* Rank number */}
        <div className="flex-shrink-0 w-8 text-center">
          {isTop3 ? (
            <span className="text-[20px] leading-none">{RANK_MEDAL[rank - 1]}</span>
          ) : (
            <span className="text-[14px] font-bold text-neutral-400 dark:text-neutral-500">{rank}</span>
          )}
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0 relative">
          <img
            src={entry.avatar}
            alt={entry.name}
            className="w-14 h-14 rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${entry.userId}`;
            }}
          />
          {isTop3 && (
            <div
              className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white dark:border-neutral-950"
              style={{ backgroundColor: primaryColor }}
            />
          )}
        </div>

        {/* Name + badges */}
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <span
            className="text-neutral-950 dark:text-white uppercase leading-none tracking-[-0.4px] truncate"
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            {entry.name}
          </span>
          {entry.badges.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {entry.badges.map((b) => (
                <BadgePill key={b.label} icon={b.icon} label={b.label} />
              ))}
            </div>
          )}
        </div>

        {/* Points */}
        <div className="flex-shrink-0 text-right">
          <span
            className="leading-none tracking-[-0.4px] whitespace-nowrap"
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "18px",
              fontWeight: 600,
              color: primaryColor,
            }}
          >
            {formatPoints(entry.points)}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function NationLeaderboard({
  nationId,
  primaryColor,
  highlightUserId,
}: {
  nationId: string;
  primaryColor: string;
  highlightUserId?: string;
}) {
  const entries = getLeaderboard(nationId);

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-neutral-400">
        <i className="fa-solid fa-trophy text-[40px] opacity-25" />
        <p className="text-sm font-medium">No leaderboard data yet</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-trophy text-[14px] text-amber-500" />
          <span className="text-[13px] font-bold text-neutral-900 dark:text-white">Top Fans</span>
        </div>
        <span className="text-[11px] text-neutral-400">Season standings</span>
      </div>

      {/* Top 3 — slightly featured */}
      <div className="bg-gradient-to-b from-amber-50/60 to-transparent dark:from-amber-900/10 dark:to-transparent">
        {entries.slice(0, 3).map((entry, i) => (
          <LeaderRow
            key={entry.userId}
            entry={entry}
            rank={i + 1}
            primaryColor={primaryColor}
            isHighlighted={highlightUserId === entry.userId}
          />
        ))}
      </div>

      {/* Rest */}
      {entries.slice(3).map((entry, i) => (
        <LeaderRow
          key={entry.userId}
          entry={entry}
          rank={i + 4}
          primaryColor={primaryColor}
          isHighlighted={highlightUserId === entry.userId}
        />
      ))}
    </div>
  );
}
