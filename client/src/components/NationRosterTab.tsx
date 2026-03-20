import { useState } from "react";
import { getRosterByNationId, getPositionGroup, Player } from "@/data/roster";

const FALLBACK = "/figmaAssets/fan-marcus-thompson.png";

const POSITION_COLORS: Record<string, { bg: string; text: string }> = {
  G:  { bg: "#fef3c7", text: "#92400e" },
  PG: { bg: "#dbeafe", text: "#1e40af" },
  SG: { bg: "#dbeafe", text: "#1e40af" },
  SF: { bg: "#d1fae5", text: "#065f46" },
  PF: { bg: "#d1fae5", text: "#065f46" },
  C:  { bg: "#ede9fe", text: "#5b21b6" },
  QB: { bg: "#fee2e2", text: "#991b1b" },
  RB: { bg: "#fce7f3", text: "#9d174d" },
  WR: { bg: "#dbeafe", text: "#1e40af" },
  TE: { bg: "#d1fae5", text: "#065f46" },
  OL: { bg: "#f3f4f6", text: "#374151" },
  DE: { bg: "#fef3c7", text: "#92400e" },
  DT: { bg: "#fef3c7", text: "#92400e" },
  LB: { bg: "#ede9fe", text: "#5b21b6" },
  CB: { bg: "#d1fae5", text: "#065f46" },
  S:  { bg: "#d1fae5", text: "#065f46" },
  D:  { bg: "#ede9fe", text: "#5b21b6" },
};

function positionColor(pos: string) {
  const base = pos.split("/")[0].trim().toUpperCase();
  return POSITION_COLORS[base] ?? { bg: "#f3f4f6", text: "#374151" };
}

/* ─── Single player card ─── */
function PlayerCard({ player, primaryColor }: { player: Player; primaryColor: string }) {
  const [imgError, setImgError] = useState(false);
  const { bg, text } = positionColor(player.position);

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 last:border-0 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors">
      {/* Avatar */}
      <div className="relative flex-shrink-0 w-14 h-14 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
        <img
          src={imgError ? FALLBACK : player.avatar}
          alt={player.name}
          className="w-full h-full object-cover object-top"
          onError={() => setImgError(true)}
        />
        {/* Jersey number badge */}
        <div
          className="absolute bottom-0 right-0 w-5 h-5 flex items-center justify-center text-[9px] font-black text-white rounded-tl-lg"
          style={{ backgroundColor: primaryColor }}
        >
          {player.number}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 min-w-0 gap-0.5">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-bold text-neutral-900 dark:text-white truncate">{player.name}</span>
          {player.status === "starter" && (
            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-green-500" title="Starter" />
          )}
        </div>
        {/* Position badge */}
        <span
          className="self-start text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none"
          style={{ backgroundColor: bg, color: text }}
        >
          {player.position}
        </span>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 flex-shrink-0">
        <div className="flex flex-col items-center">
          <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{player.height}</span>
          <span className="text-[9px] text-neutral-400 uppercase tracking-wide font-medium">HT</span>
        </div>
        <div className="w-px h-6 bg-neutral-200 dark:bg-neutral-700" />
        <div className="flex flex-col items-center">
          <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{player.weight}</span>
          <span className="text-[9px] text-neutral-400 uppercase tracking-wide font-medium">WT</span>
        </div>
        <div className="w-px h-6 bg-neutral-200 dark:bg-neutral-700" />
        <div className="flex flex-col items-center">
          <span
            className="text-[14px] font-black"
            style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif", color: primaryColor }}
          >
            #{player.number}
          </span>
          <span className="text-[9px] text-neutral-400 uppercase tracking-wide font-medium">NO</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Desktop grid card ─── */
function PlayerGridCard({ player, primaryColor }: { player: Player; primaryColor: string }) {
  const [imgError, setImgError] = useState(false);
  const { bg, text } = positionColor(player.position);

  return (
    <div className="flex flex-col items-center bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-2xl overflow-hidden hover:shadow-md transition-shadow cursor-default">
      {/* Color header */}
      <div
        className="w-full h-20 relative flex items-end justify-center"
        style={{ background: `linear-gradient(160deg, ${primaryColor}dd, ${primaryColor}66)` }}
      >
        {/* Jersey number */}
        <span
          className="absolute top-2 right-2 text-white/50 font-black leading-none select-none"
          style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif", fontSize: "40px" }}
        >
          {player.number}
        </span>
        {/* Player photo — floats over the bottom edge */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden border-[3px] border-white shadow-lg translate-y-1/2 bg-neutral-100">
          <img
            src={imgError ? FALLBACK : player.avatar}
            alt={player.name}
            className="w-full h-full object-cover object-top"
            onError={() => setImgError(true)}
          />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col items-center gap-2 pt-10 pb-4 px-3 w-full">
        <div className="flex flex-col items-center gap-1">
          <span className="text-[14px] font-black text-neutral-900 dark:text-white text-center leading-tight">{player.name}</span>
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: bg, color: text }}
          >
            {player.position}
          </span>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-3 w-full justify-center">
          <div className="flex flex-col items-center">
            <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{player.height}</span>
            <span className="text-[9px] text-neutral-400 uppercase tracking-wide">Height</span>
          </div>
          <div className="w-px h-6 bg-neutral-200 dark:bg-neutral-700" />
          <div className="flex flex-col items-center">
            <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{player.weight}</span>
            <span className="text-[9px] text-neutral-400 uppercase tracking-wide">Weight</span>
          </div>
        </div>

        {player.status === "starter" && (
          <div className="flex items-center gap-1.5 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-full px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-[9px] font-bold text-green-700 dark:text-green-400 uppercase tracking-wide">Starter</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Main exported component ─── */
export function NationRosterTab({
  nationId,
  primaryColor,
  layout = "list",
}: {
  nationId: string;
  primaryColor: string;
  layout?: "list" | "grid";
}) {
  const players = getRosterByNationId(nationId);
  const [filter, setFilter] = useState("All");

  if (!players.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-neutral-400">
        <i className="fa-solid fa-users text-[40px] opacity-30" />
        <p className="text-sm font-medium">Roster unavailable</p>
      </div>
    );
  }

  const groups = Array.from(new Set(players.map((p) => getPositionGroup(p.position))));
  const allFilters = ["All", ...groups];

  const filtered = filter === "All"
    ? players
    : players.filter((p) => getPositionGroup(p.position) === filter);

  const starters = filtered.filter((p) => p.status === "starter");
  const bench = filtered.filter((p) => p.status !== "starter");

  return (
    <div className="flex flex-col w-full">
      {/* Filter pills */}
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-hide">
        {allFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors border ${
              filter === f
                ? "text-white border-transparent"
                : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700"
            }`}
            style={filter === f ? { backgroundColor: primaryColor, borderColor: primaryColor } : {}}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto flex-shrink-0 text-[11px] text-neutral-400 font-medium whitespace-nowrap">
          {filtered.length} players
        </span>
      </div>

      {layout === "grid" ? (
        /* Desktop grid */
        <div className="p-5">
          {starters.length > 0 && (
            <section className="mb-6">
              <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />Starters
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {starters.map((p) => <PlayerGridCard key={p.id} player={p} primaryColor={primaryColor} />)}
              </div>
            </section>
          )}
          {bench.length > 0 && (
            <section>
              <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Bench / Depth</h3>
              <div className="grid grid-cols-3 gap-3">
                {bench.map((p) => <PlayerGridCard key={p.id} player={p} primaryColor={primaryColor} />)}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* Mobile list */
        <div className="flex flex-col">
          {starters.length > 0 && (
            <section>
              <div className="flex items-center gap-2 px-4 py-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">Starters</span>
              </div>
              {starters.map((p) => <PlayerCard key={p.id} player={p} primaryColor={primaryColor} />)}
            </section>
          )}
          {bench.length > 0 && (
            <section>
              <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800">
                <span className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">Bench / Depth</span>
              </div>
              {bench.map((p) => <PlayerCard key={p.id} player={p} primaryColor={primaryColor} />)}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
