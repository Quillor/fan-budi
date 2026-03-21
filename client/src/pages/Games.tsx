import { useState } from "react";
import { useLocation } from "wouter";
import { MessageCircleIcon, MapPinIcon } from "lucide-react";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { getAllGames, FlatGame, GameStatus, GameTeam, Commentator } from "@/data/games";

const LEAGUES = ["All", "NHL", "NBA", "ACC"];

function filterByToggles(games: FlatGame[], chatOn: boolean, inPersonOn: boolean): FlatGame[] {
  if (!chatOn && !inPersonOn) return games;
  return games.filter((g) => {
    if (chatOn && inPersonOn) return g.hasChat && g.hasInPerson;
    if (chatOn) return g.hasChat;
    if (inPersonOn) return g.hasInPerson;
    return true;
  });
}

function statusOrder(s: GameStatus) {
  return { LIVE: 0, TODAY: 1, UPCOMING: 2, FINAL: 3 }[s];
}

/* ─── Team half panel (matches GamesSidebar style) ─── */
function TeamHalf({
  team,
  commentator,
  align,
  showScore,
}: {
  team: GameTeam;
  commentator: Commentator;
  align: "left" | "right";
  showScore: boolean;
}) {
  const isLeft = align === "left";
  return (
    <div className="relative flex-1 h-full overflow-hidden flex flex-col justify-end pb-2 pt-1 px-1">
      {/* Team color solid base */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: team.primaryColor }}
      />

      {/* Commentator headshot background */}
      <img
        src={commentator.avatar}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1]"
        style={{ objectPosition: "center 20%" }}
        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
      />

      {/* Team color diagonal stripe */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: `linear-gradient(${isLeft ? "135deg" : "225deg"}, ${team.primaryColor}cc 0%, ${team.primaryColor}55 60%, transparent 80%)`,
        }}
      />

      {/* Dark gradient at bottom for text legibility */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[3] pointer-events-none"
        style={{
          width: "100%",
          height: "72px",
          background: "linear-gradient(169deg, rgba(0,0,0,0) 22%, rgba(0,0,0,0.85) 84%)",
        }}
      />

      {/* Content */}
      <div className={`relative z-[4] flex flex-col gap-px ${isLeft ? "items-start" : "items-end"}`}>
        {/* Team logo + abbreviation + record */}
        <div className={`flex items-center gap-1 w-full ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
          <div className="relative flex-shrink-0 w-8 h-8 rounded-full overflow-hidden border border-white bg-white">
            <img
              src={team.logo}
              alt={team.name}
              className="absolute inset-0 w-full h-full object-contain p-0.5"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>

          <p
            className={`flex-1 min-w-0 text-[#fafafa] leading-[1.2] tracking-[-0.4px] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] ${isLeft ? "text-left" : "text-right"}`}
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {team.record ? `${team.abbreviation} · ${team.record}` : team.abbreviation}
          </p>

          {/* Score */}
          {showScore && team.score !== undefined && (
            <span
              className="text-[#fafafa] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] leading-[1.2] tracking-[-1.1px] flex-shrink-0"
              style={{
                fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
                fontSize: "50px",
                fontWeight: 800,
              }}
            >
              {team.score}
            </span>
          )}
        </div>

        {/* Commentator name */}
        <p
          className={`text-[#fafafa] text-[14px] font-semibold leading-[20px] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] whitespace-nowrap ${isLeft ? "text-left" : "text-right"}`}
        >
          {commentator.name}
        </p>
      </div>
    </div>
  );
}

/* ─── Shared game card ─── */
export function GameCard({
  game,
  compact = false,
  onClick,
}: {
  game: FlatGame;
  compact?: boolean;
  onClick: () => void;
}) {
  const showScore = game.status === "LIVE" || game.status === "FINAL";

  return (
    <div
      onClick={onClick}
      data-testid={`card-game-${game.id}`}
      className="flex flex-col border border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      {/* Split panel */}
      <div
        className="flex w-full relative bg-neutral-900"
        style={{ height: compact ? "122px" : "145px" }}
      >
        <TeamHalf team={game.homeTeam} commentator={game.commentators[0]} align="left" showScore={showScore} />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/20 z-10" />
        <TeamHalf team={game.awayTeam} commentator={game.commentators[1]} align="right" showScore={showScore} />
      </div>

      {/* Footer */}
      <div className="flex flex-col bg-white dark:bg-neutral-900">
        <div className="flex items-center justify-between px-2 py-1">
          <span
            className="text-neutral-950 dark:text-white tracking-[-0.3px] whitespace-nowrap leading-none"
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "26px",
              fontWeight: 600,
            }}
          >
            {game.statusDetail}
          </span>

          {game.status === "LIVE" ? (
            <div className="flex items-center gap-1.5 bg-red-600 text-white text-[12px] font-semibold px-2 py-0.5 rounded-lg tracking-[0.18px] fb-live-glow flex-shrink-0">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse flex-shrink-0" />
              <span>LIVE</span>
            </div>
          ) : game.status === "FINAL" ? (
            <span className={`text-[11px] font-bold flex-shrink-0 ${game.statusDetail.includes("W ") ? "text-green-600" : "text-red-500"}`}>
              FINAL
            </span>
          ) : (
            <button data-testid={`button-notify-${game.id}`} className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors text-neutral-900 dark:text-white text-[12px] font-semibold px-2 py-0.5 rounded-lg tracking-[0.18px] flex-shrink-0">
              <i className="fa-regular fa-bell text-[10px]" />
              <span>Notify me</span>
            </button>
          )}
        </div>

        {/* Watch party indicators */}
        {(game.hasChat || game.hasInPerson) && (
          <div className="flex items-center gap-2 px-2 pb-1.5">
            {game.hasChat && (
              <div className="flex items-center gap-1 text-neutral-500 dark:text-neutral-400">
                <MessageCircleIcon className="w-3 h-3" />
                <span className="text-[10px] font-medium">Chat</span>
              </div>
            )}
            {game.hasInPerson && game.watchPartyEvents && game.watchPartyEvents.length > 0 && (
              <div className="flex items-center gap-1 text-neutral-500 dark:text-neutral-400 min-w-0">
                <MapPinIcon className="w-3 h-3 flex-shrink-0" />
                <span className="text-[10px] font-medium truncate">
                  {game.watchPartyEvents[0].venueName} · {game.watchPartyEvents[0].address}
                </span>
                {game.watchPartyEvents.length > 1 && (
                  <span className="text-[10px] font-medium text-neutral-400 flex-shrink-0">
                    · +{game.watchPartyEvents.length - 1} more
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Toggle filter buttons ─── */
function FilterToggles({ chatOn, inPersonOn, onChatToggle, onInPersonToggle }: {
  chatOn: boolean;
  inPersonOn: boolean;
  onChatToggle: () => void;
  onInPersonToggle: () => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        data-testid="button-filter-chat"
        onClick={onChatToggle}
        className={`flex items-center gap-1 text-[12px] font-bold px-3 py-1.5 rounded-full transition-colors ${
          chatOn
            ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900"
            : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
        }`}
      >
        <MessageCircleIcon className="w-3 h-3" />
        Chat
      </button>
      <button
        data-testid="button-filter-inperson"
        onClick={onInPersonToggle}
        className={`flex items-center gap-1 text-[12px] font-bold px-3 py-1.5 rounded-full transition-colors ${
          inPersonOn
            ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900"
            : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
        }`}
      >
        <MapPinIcon className="w-3 h-3" />
        In Person
      </button>
    </div>
  );
}

/* ─── Mobile feed ─── */
function MobileGamesFeed({ onGameClick }: { onGameClick: (id: string) => void }) {
  const [activeLeague, setActiveLeague] = useState("All");
  const [timePeriod, setTimePeriod] = useState<TimePeriod>("today");
  const [chatOn, setChatOn] = useState(false);
  const [inPersonOn, setInPersonOn] = useState(false);
  const all = getAllGames();
  const byTime   = filterByTime(all, timePeriod);
  const byLeague = activeLeague === "All" ? byTime : byTime.filter((g) => g.league === activeLeague);
  const filtered = filterByToggles(byLeague, chatOn, inPersonOn);
  const live = filtered.filter((g) => g.status === "LIVE");
  const rest = filtered.filter((g) => g.status !== "LIVE");

  return (
    <div className="flex flex-col w-full min-h-full bg-white dark:bg-neutral-950">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-3">
        <h1
          className="text-[32px] font-black text-neutral-950 dark:text-white leading-none uppercase mb-2"
          style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}
        >
          Games
        </h1>

        {/* Time-period tabs */}
        <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-[10px] p-[3px] w-full mb-2">
          {TIME_TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTimePeriod(key)}
              data-testid={`button-time-${key}`}
              className={`flex-1 text-[13px] font-semibold py-1.5 rounded-[8px] transition-all ${
                timePeriod === key
                  ? "bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-sm"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* League filter pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide mb-2">
          {LEAGUES.map((l) => (
            <button
              key={l}
              onClick={() => setActiveLeague(l)}
              data-testid={`button-league-${l}`}
              className={`flex-shrink-0 text-[12px] font-bold px-3 py-1.5 rounded-full transition-colors ${
                activeLeague === l
                  ? "bg-red-600 text-white"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Toggle filter buttons */}
        <FilterToggles
          chatOn={chatOn}
          inPersonOn={inPersonOn}
          onChatToggle={() => setChatOn((p) => !p)}
          onInPersonToggle={() => setInPersonOn((p) => !p)}
        />
      </div>

      <div className="flex flex-col gap-6 px-4 py-4">
        {timePeriod === "today" && live.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Live Now
            </h3>
            <div className="flex flex-col gap-3">
              {live.map((g) => <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />)}
            </div>
          </section>
        )}
        {rest.length > 0 && (
          <section>
            {timePeriod === "today" && live.length > 0 && (
              <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Today's Games</h3>
            )}
            <div className="flex flex-col gap-3">
              {rest.map((g) => <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />)}
            </div>
          </section>
        )}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-2 text-neutral-400">
            <i className="fa-regular fa-calendar text-[28px] opacity-40" />
            <p className="text-sm">No games for this selection</p>
          </div>
        )}
      </div>
    </div>
  );
}

type TimePeriod = "today" | "upcoming" | "past";
const TIME_TABS: { key: TimePeriod; label: string }[] = [
  { key: "past",     label: "Past" },
  { key: "today",    label: "Today" },
  { key: "upcoming", label: "Upcoming" },
];

function filterByTime(games: ReturnType<typeof getAllGames>, period: TimePeriod) {
  if (period === "today")    return games.filter((g) => g.status === "LIVE" || g.status === "TODAY");
  if (period === "upcoming") return games.filter((g) => g.status === "UPCOMING");
  return games.filter((g) => g.status === "FINAL");
}

/* ─── Desktop grid feed ─── */
function DesktopGamesFeed({ onGameClick }: { onGameClick: (id: string) => void }) {
  const [activeLeague, setActiveLeague] = useState("All");
  const [timePeriod, setTimePeriod] = useState<TimePeriod>("today");
  const [chatOn, setChatOn] = useState(false);
  const [inPersonOn, setInPersonOn] = useState(false);
  const all = getAllGames();

  const byTime   = filterByTime(all, timePeriod);
  const byLeague = activeLeague === "All" ? byTime : byTime.filter((g) => g.league === activeLeague);
  const filtered = filterByToggles(byLeague, chatOn, inPersonOn);

  const live = filtered.filter((g) => g.status === "LIVE");
  const rest = filtered.filter((g) => g.status !== "LIVE");

  return (
    <div className="flex flex-col w-full h-full overflow-y-auto bg-white dark:bg-neutral-950">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-6 pt-3 pb-0">
        <div className="flex items-center justify-between mb-3">
          <h1
            className="text-[28px] font-black text-neutral-950 dark:text-white uppercase leading-none"
            style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}
          >
            Games
          </h1>
          <div className="flex gap-2">
            {LEAGUES.map((l) => (
              <button
                key={l}
                onClick={() => setActiveLeague(l)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors ${
                  activeLeague === l
                    ? "bg-red-600 text-white"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        {/* Time-period segmented tabs */}
        <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-[10px] p-[3px] w-full mb-2">
          {TIME_TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTimePeriod(key)}
              className={`flex-1 text-[13px] font-semibold py-1.5 rounded-[8px] transition-all ${
                timePeriod === key
                  ? "bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-sm"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {/* Toggle filter buttons */}
        <div className="pb-3">
          <FilterToggles
            chatOn={chatOn}
            inPersonOn={inPersonOn}
            onChatToggle={() => setChatOn((p) => !p)}
            onInPersonToggle={() => setInPersonOn((p) => !p)}
          />
        </div>
      </div>

      {/* Game grid */}
      <div className="p-5 flex flex-col gap-6">
        {timePeriod === "today" && live.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Live Now
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {live.map((g) => <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />)}
            </div>
          </section>
        )}
        {rest.length > 0 && (
          <section>
            {timePeriod === "today" && live.length > 0 && (
              <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Today's Games</h3>
            )}
            <div className="grid grid-cols-2 gap-4">
              {rest.map((g) => <GameCard key={g.id} game={g} onClick={() => onGameClick(g.id)} />)}
            </div>
          </section>
        )}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-2 text-neutral-400">
            <i className="fa-regular fa-calendar text-[32px] opacity-40" />
            <p className="text-sm">No games for this selection</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Page ─── */
export function Games() {
  const [, navigate] = useLocation();
  const handleGameClick = (id: string) => navigate(`/games/${id}`);

  return (
    <>
      {/* MOBILE */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="flex-1 overflow-y-auto pb-14">
          <MobileGamesFeed onGameClick={handleGameClick} />
        </div>
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">
            {/* Left sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>
            {/* Center+right merged: full-width game grid */}
            <div className="flex-1 min-w-0 overflow-hidden">
              <DesktopGamesFeed onGameClick={handleGameClick} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
