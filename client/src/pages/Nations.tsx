import { useState } from "react";
import { useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { nations, NationData } from "@/data/nations";
import { UsersIcon, PinIcon, TrendingUpIcon, MessageCircleIcon } from "lucide-react";

const LEAGUES = ["All", "NHL", "NBA", "ACC"];

const joinedIds = new Set(["caniac-nation", "wolfpack-football-nation", "duke-basketball-nation"]);
const pinnedIds = new Set(["caniac-nation"]);

function typeOf(n: NationData): "pinned" | "joined" | "recommended" {
  if (pinnedIds.has(n.id)) return "pinned";
  if (joinedIds.has(n.id)) return "joined";
  return "recommended";
}

/* ─── Mobile nation row (same pattern as NationsSidebar TeamCard) ─── */
function MobileNationRow({ nation, onClick }: { nation: NationData; onClick: () => void }) {
  const type = typeOf(nation);
  return (
    <div
      onClick={onClick}
      className="flex items-center w-full px-4 py-3 gap-3 hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer transition-colors border-b border-neutral-100 dark:border-neutral-800 last:border-0"
    >
      <div className="relative flex-shrink-0 w-10 h-10 rounded-full overflow-hidden bg-neutral-100 border-2 border-white shadow-sm"
        style={{ boxShadow: `0 0 0 2px ${nation.primaryColor}44` }}>
        <img src={nation.logo} alt={nation.name} className="absolute inset-0 w-full h-full object-cover" />
      </div>

      <div className="flex flex-col flex-1 min-w-0">
        <span className="uppercase text-neutral-950 dark:text-white leading-[1.2] truncate font-bold text-[18px]"
          style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}>
          {nation.name}
        </span>
        <div className="flex items-center gap-2 text-[11px] text-neutral-500">
          <span className="font-medium">{nation.league}</span>
          <span className="w-0.5 h-0.5 rounded-full bg-neutral-400" />
          <div className="flex items-center gap-0.5">
            <UsersIcon className="w-3 h-3" />
            <span>{nation.fans}</span>
          </div>
          <span className="w-0.5 h-0.5 rounded-full bg-neutral-400" />
          <div className="flex items-center gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span>{nation.online} online</span>
          </div>
        </div>
      </div>

      {type === "pinned" && (
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="-rotate-45"><PinIcon className="w-4 h-4 text-neutral-400" /></div>
          <span className="text-[11px] bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">9+</span>
        </div>
      )}
      {type === "joined" && (
        <span className="text-[11px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-bold px-2 py-0.5 rounded-full flex-shrink-0">Joined</span>
      )}
      {type === "recommended" && (
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex-shrink-0 text-[12px] font-bold px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors"
        >
          Join
        </button>
      )}
    </div>
  );
}

/* ─── Desktop grid card ─── */
function DesktopNationCard({ nation, onClick }: { nation: NationData; onClick: () => void }) {
  const type = typeOf(nation);
  const postsPerWeek = (nation.posts.length * 47 + 30) % 500 + 120; // deterministic mock
  const winRate = nation.id === "laker-nation" ? 63 : nation.id === "warrior-nation" ? 69 : nation.id === "duke-basketball-nation" ? 82 : 57;

  return (
    <div
      onClick={onClick}
      className="flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 bg-white dark:bg-neutral-900 group"
    >
      {/* Color banner */}
      <div
        className="relative h-[80px] flex items-end px-4 pb-3"
        style={{ background: `linear-gradient(135deg, ${nation.primaryColor}, ${nation.gradientColor})` }}
      >
        {/* Nation logo */}
        <div className="absolute bottom-0 translate-y-1/2 left-4 w-14 h-14 rounded-full border-[3px] border-white shadow-lg overflow-hidden bg-white">
          <img src={nation.logo} alt={nation.name} className="w-full h-full object-cover" />
        </div>
        {/* League badge */}
        <div className="ml-auto bg-white/20 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-full">
          {nation.league}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 px-4 pt-9 pb-4">
        {/* Name + type */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[20px] font-black uppercase leading-tight text-neutral-950 dark:text-white flex-1"
            style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}>
            {nation.name}
          </h3>
          {type === "pinned" && <PinIcon className="w-4 h-4 -rotate-45 text-neutral-400 flex-shrink-0 mt-0.5" />}
          {type === "joined" && (
            <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex-shrink-0">Joined</span>
          )}
        </div>

        {/* Description */}
        <p className="text-[12px] text-neutral-500 leading-[1.5] line-clamp-2">{nation.description}</p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center bg-neutral-50 dark:bg-neutral-800 rounded-xl py-2 px-1">
            <div className="flex items-center gap-1 mb-0.5">
              <UsersIcon className="w-3 h-3 text-neutral-400" />
              <span className="text-[16px] font-black text-neutral-900 dark:text-white"
                style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}>
                {nation.fans}
              </span>
            </div>
            <span className="text-[9px] text-neutral-400 uppercase font-bold tracking-wide">Members</span>
          </div>
          <div className="flex flex-col items-center bg-neutral-50 dark:bg-neutral-800 rounded-xl py-2 px-1">
            <div className="flex items-center gap-1 mb-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="text-[16px] font-black text-neutral-900 dark:text-white"
                style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}>
                {nation.online}
              </span>
            </div>
            <span className="text-[9px] text-neutral-400 uppercase font-bold tracking-wide">Online</span>
          </div>
          <div className="flex flex-col items-center bg-neutral-50 dark:bg-neutral-800 rounded-xl py-2 px-1">
            <div className="flex items-center gap-1 mb-0.5">
              <TrendingUpIcon className="w-3 h-3 text-neutral-400" />
              <span className="text-[16px] font-black text-neutral-900 dark:text-white"
                style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}>
                {winRate}%
              </span>
            </div>
            <span className="text-[9px] text-neutral-400 uppercase font-bold tracking-wide">Win Rate</span>
          </div>
        </div>

        {/* Posts this week */}
        <div className="flex items-center gap-2 text-[11px] text-neutral-400">
          <MessageCircleIcon className="w-3.5 h-3.5" />
          <span><span className="font-bold text-neutral-700 dark:text-neutral-300">{postsPerWeek}</span> posts this week</span>
        </div>

        {/* CTA button */}
        {type === "recommended" ? (
          <button
            onClick={(e) => { e.stopPropagation(); }}
            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-[13px] rounded-xl transition-colors"
          >
            Join Nation
          </button>
        ) : (
          <button
            onClick={(e) => { e.stopPropagation(); onClick(); }}
            className="w-full py-2.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 font-bold text-[13px] rounded-xl transition-colors"
          >
            View Nation
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Mobile feed ─── */
function MobileNationsFeed({ onNationClick }: { onNationClick: (id: string) => void }) {
  const [activeLeague, setActiveLeague] = useState("All");
  const filtered = activeLeague === "All" ? nations : nations.filter((n) => n.league === activeLeague);

  const pinned = filtered.filter((n) => pinnedIds.has(n.id));
  const joined = filtered.filter((n) => joinedIds.has(n.id) && !pinnedIds.has(n.id));
  const recommended = filtered.filter((n) => !joinedIds.has(n.id) && !pinnedIds.has(n.id));

  return (
    <div className="flex flex-col w-full bg-white dark:bg-neutral-950">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-3">
        <h1 className="text-[32px] font-black text-neutral-950 dark:text-white leading-none uppercase"
          style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}>
          Nations
        </h1>
        {/* League filter pills */}
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1 scrollbar-hide">
          {LEAGUES.map((l) => (
            <button key={l} onClick={() => setActiveLeague(l)}
              className={`flex-shrink-0 text-[12px] font-bold px-3 py-1.5 rounded-full transition-colors ${
                activeLeague === l ? "bg-red-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
              }`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {pinned.length > 0 && (
        <section>
          <div className="flex items-center justify-between px-4 py-2 bg-neutral-50 dark:bg-neutral-900">
            <span className="text-[11px] font-bold text-red-600 dark:text-red-500 uppercase tracking-widest">Pinned</span>
            <button className="text-[11px] font-bold text-red-500">Edit</button>
          </div>
          {pinned.map((n) => <MobileNationRow key={n.id} nation={n} onClick={() => onNationClick(n.id)} />)}
        </section>
      )}

      {joined.length > 0 && (
        <section>
          <div className="flex items-center justify-between px-4 py-2 bg-neutral-50 dark:bg-neutral-900">
            <span className="text-[11px] font-bold text-red-600 dark:text-red-500 uppercase tracking-widest">My Nations</span>
            <button className="text-[11px] font-bold text-red-500">Recent</button>
          </div>
          {joined.map((n) => <MobileNationRow key={n.id} nation={n} onClick={() => onNationClick(n.id)} />)}
        </section>
      )}

      {recommended.length > 0 && (
        <section>
          <div className="flex items-center justify-between px-4 py-2 bg-neutral-50 dark:bg-neutral-900">
            <span className="text-[11px] font-bold text-red-600 dark:text-red-500 uppercase tracking-widest">Recommended Nations</span>
          </div>
          {recommended.map((n) => <MobileNationRow key={n.id} nation={n} onClick={() => onNationClick(n.id)} />)}
        </section>
      )}
    </div>
  );
}

/* ─── Desktop grid ─── */
function DesktopNationsGrid({ onNationClick }: { onNationClick: (id: string) => void }) {
  const [activeLeague, setActiveLeague] = useState("All");
  const filtered = activeLeague === "All" ? nations : nations.filter((n) => n.league === activeLeague);

  return (
    <div className="flex flex-col w-full h-full overflow-y-auto bg-white dark:bg-neutral-950">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-6 py-3 flex items-center justify-between">
        <h1 className="text-[28px] font-black text-neutral-950 dark:text-white uppercase leading-none"
          style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica, sans-serif" }}>
          All Nations
        </h1>
        <div className="flex gap-2">
          {LEAGUES.map((l) => (
            <button key={l} onClick={() => setActiveLeague(l)}
              className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors ${
                activeLeague === l ? "bg-red-600 text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
              }`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 grid grid-cols-2 gap-4">
        {filtered.map((n) => (
          <DesktopNationCard key={n.id} nation={n} onClick={() => onNationClick(n.id)} />
        ))}
      </div>
    </div>
  );
}

/* ─── Page ─── */
export function Nations() {
  const [, navigate] = useLocation();
  const handleNationClick = (id: string) => navigate(`/nation/${id}`);

  return (
    <>
      {/* MOBILE */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="flex-1 overflow-y-auto pb-14">
          <MobileNationsFeed onNationClick={handleNationClick} />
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
            {/* Center + right merged: nations grid */}
            <div className="flex-1 min-w-0 overflow-hidden">
              <DesktopNationsGrid onNationClick={handleNationClick} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
