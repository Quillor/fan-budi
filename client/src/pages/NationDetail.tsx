import { useState } from "react";
import { useParams, useLocation } from "wouter";
import {
  ChevronLeftIcon,
  UsersIcon,
  CircleIcon,
  TrophyIcon,
  MessageCircleIcon,
  SendIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getNationById } from "@/data/nations";
import { NationGamesTab } from "@/components/NationGamesTab";
import { NationRosterTab } from "@/components/NationRosterTab";
import { NationLeaderboard } from "@/components/NationLeaderboard";
import { NationSettings } from "@/components/NationSettings";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";

const NAV_TABS = ["Feed", "Games", "Team", "Leaderboard", "Settings"];

function NationContent({ nationId, rosterLayout = "list" }: { nationId: string; rosterLayout?: "list" | "grid" }) {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState(0);
  const nation = getNationById(nationId);

  if (!nation) {
    return (
      <div className="flex flex-col items-center justify-center p-12 gap-4">
        <p className="text-neutral-500 text-lg">Nation not found.</p>
        <button
          className="text-red-600 font-semibold underline"
          onClick={() => navigate("/")}
        >
          Back to Feed
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* ── Hero header ── */}
      <div className="relative w-full" style={{ height: 403 }}>
        {/* Team colour background */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(160deg, ${nation.primaryColor} 0%, ${nation.gradientColor} 100%)`,
          }}
        />

        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Team logo watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.12]">
          <img
            src={nation.logo}
            alt=""
            className="w-72 h-72 object-contain"
            aria-hidden="true"
          />
        </div>

        {/* Mobile back button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 left-4 lg:hidden w-9 h-9 flex items-center justify-center bg-black/30 rounded-full text-white hover:bg-black/50 transition-colors z-10"
          aria-label="Go back"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>

        {/* Bottom card — slides over the hero */}
        <div
          className="absolute left-0 right-0 bottom-0 bg-white dark:bg-neutral-950 rounded-t-[36px] shadow-[0_0_8px_2px_rgba(0,0,0,0.5)] px-4 pt-4 pb-3 flex flex-col gap-2"
        >
          {/* Row 1: back (desktop) + logo + name */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate("/")}
              className="hidden lg:flex w-7 h-7 items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0"
              aria-label="Go back"
            >
              <ChevronLeftIcon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
            </button>

            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white flex-shrink-0">
              <img
                src={nation.logo}
                alt={nation.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <span
              className="text-neutral-950 dark:text-white uppercase leading-none tracking-[-0.3px]"
              style={{
                fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
                fontSize: "30px",
                fontWeight: 600,
              }}
            >
              {nation.name}
            </span>
          </div>

          {/* Row 2: tags */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg px-1.5 py-0.5 text-xs text-neutral-700 dark:text-neutral-300">
              <UsersIcon className="w-3 h-3" />
              {nation.fans} Fans
            </span>
            <span className="inline-flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg px-1.5 py-0.5 text-xs text-neutral-700 dark:text-neutral-300">
              <CircleIcon className="w-2 h-2 fill-red-600 text-red-600" />
              {nation.online} Online Now
            </span>
          </div>

          {/* Row 3: description */}
          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-[1.5] line-clamp-2">
            {nation.description}
          </p>

          {/* Row 4: join button */}
          <div className="flex items-center gap-2 mt-1">
            <button
              className="flex-1 h-9 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: nation.primaryColor }}
            >
              Join Nation
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex-shrink-0">
              <SendIcon className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Sub-navigation ── */}
      <div className="sticky top-0 lg:top-[72px] z-20 bg-white dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800 px-3 py-2">
        <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-[12px] p-1 w-full overflow-x-auto">
          {NAV_TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`flex-shrink-0 flex-1 text-[14px] font-semibold py-1.5 px-3 rounded-[10px] transition-all tracking-[0.07px] whitespace-nowrap leading-[21px] ${
                activeTab === i
                  ? "bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-sm"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ── Filter bar ── */}
      {activeTab === 0 && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-neutral-100 dark:border-neutral-800">
          <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 rounded-full px-3 py-1 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
            <SlidersHorizontalIcon className="w-3 h-3" />
            Filter
          </button>
          {["Top", "New", "Hot"].map((f) => (
            <button
              key={f}
              className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 rounded-full px-3 py-1 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {/* ── Tab content ── */}
      {activeTab === 0 && (
        <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
          {nation.posts.map((post) => (
            <div key={post.id} className="flex flex-col px-4 py-3 gap-2 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors">
              {/* Post header */}
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarImage src={post.avatar} alt={post.name} className="object-cover" />
                  <AvatarFallback className="text-xs">{post.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-950 dark:text-white truncate">{post.name}</span>
                    <span className="text-xs text-neutral-500 flex-shrink-0 ml-2">{post.time}</span>
                  </div>
                  <span className="text-xs text-neutral-500">{nation.name}</span>
                </div>
              </div>

              {/* Post text */}
              <p className="text-sm text-neutral-900 dark:text-neutral-100 leading-relaxed">{post.text}</p>

              {/* Post image */}
              {post.image && (
                <div
                  className="h-[280px] w-full rounded-lg bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
              )}

              {/* Post video */}
              {post.video && !post.image && (
                <div className="w-full bg-black rounded-lg overflow-hidden" style={{ maxHeight: "360px" }}>
                  <video
                    src={post.video}
                    className="w-full"
                    style={{ maxHeight: "360px", objectFit: "contain", display: "block" }}
                    muted
                    playsInline
                    controls
                    preload="metadata"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              )}

              {/* Action bar */}
              <div className="flex items-center gap-4">
                <button className="inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors">
                  <TrophyIcon className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-xs">{post.likes.toLocaleString()}</span>
                </button>
                <button className="inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors">
                  <MessageCircleIcon className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-xs">{post.comments}</span>
                </button>
                <button className="inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors">
                  <SendIcon className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-xs">{post.shares}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 1 && (
        <NationGamesTab nationId={nation.id} />
      )}

      {activeTab === 2 && (
        <NationRosterTab
          nationId={nation.id}
          primaryColor={nation.primaryColor}
          layout={rosterLayout}
        />
      )}

      {activeTab === 3 && (
        <NationLeaderboard nationId={nation.id} primaryColor={nation.primaryColor} />
      )}

      {activeTab === 4 && (
        <NationSettings nation={nation} />
      )}
    </div>
  );
}

export const NationDetail = (): JSX.Element => {
  const params = useParams<{ id: string }>();

  return (
    <>
      {/* ── MOBILE layout ── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950 overflow-x-hidden">
        <NationContent nationId={params.id} />
      </div>

      {/* ── DESKTOP layout ── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        {/* Fixed full-width top nav */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>

        {/* 3-column layout — centered to 1440px */}
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">

            {/* Left sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>

            {/* Center — Nation detail */}
            <div className="flex-1 min-w-0 overflow-y-auto bg-white dark:bg-neutral-950">
              <div className="flex flex-col w-full max-w-[696px] mx-auto">
                <NationContent nationId={params.id} rosterLayout="grid" />
              </div>
            </div>

            {/* Right sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
