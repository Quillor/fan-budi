import { useState, useMemo, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import {
  ChevronLeftIcon,
  UsersIcon,
  CircleIcon,
  SendIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { getNationById } from "@/data/nations";
import { PostCard } from "@/components/PostCard";
import { PollCard } from "@/components/PollCard";
import { VideoFeedModal, VideoPostItem } from "@/components/VideoFeedModal";
import { NationGamesTab } from "@/components/NationGamesTab";
import { NationRosterTab } from "@/components/NationRosterTab";
import { NationLeaderboard } from "@/components/NationLeaderboard";
import { NationSettings } from "@/components/NationSettings";
import { NationEventsTab } from "@/components/NationEventsTab";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";

const NAV_TABS = ["Feed", "Games", "Team", "Events", "Leaderboard", "Settings"];

function NationContent({ nationId, rosterLayout = "list" }: { nationId: string; rosterLayout?: "list" | "grid" }) {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState(0);
  const [highlightUser, setHighlightUser] = useState<string | undefined>(undefined);
  const [videoModalId, setVideoModalId] = useState<string | null>(null);
  const nation = getNationById(nationId);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    const highlight = params.get("highlight") ?? undefined;
    if (tab === "leaderboard") setActiveTab(4);
    else setActiveTab(0);
    setHighlightUser(highlight);
  }, [nationId]);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tab") === "leaderboard") setActiveTab(4);
      else setActiveTab(0);
      setHighlightUser(params.get("highlight") ?? undefined);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const nationVideoItems = useMemo<VideoPostItem[]>(() =>
    (nation?.posts ?? [])
      .filter((p) => !!p.video)
      .map((p) => ({
        id: String(p.id),
        src: p.video!,
        author: p.name,
        authorAvatar: p.avatar,
        community: nation!.name,
        body: p.text,
        likes: p.likes.toLocaleString(),
        comments: String(p.comments),
        shares: String(p.shares),
      })),
    [nation]
  );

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
      <div className="sticky top-0 z-20 bg-white dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800 px-3 py-2">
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
        <div className="flex flex-col">
          {nation.posts.map((post) =>
            post.poll ? (
              <PollCard
                key={post.id}
                postId={String(post.id)}
                avatarSrc={post.avatar}
                avatarAlt={post.name}
                avatarFallback={post.name.slice(0, 2).toUpperCase()}
                name={post.name}
                profileId={post.authorId}
                community={nation.name}
                timestamp={post.time}
                body={post.text}
                options={post.poll.options}
                totalVotes={post.poll.totalVotes}
                userVotedIndex={post.poll.userVotedIndex}
                closed={post.poll.closed}
                winnerIndex={post.poll.winnerIndex}
                likesCount={post.likes.toLocaleString()}
                commentsCount={String(post.comments)}
                sharesCount={String(post.shares)}
              />
            ) : (
              <PostCard
                key={post.id}
                postId={String(post.id)}
                avatarSrc={post.avatar}
                avatarAlt={post.name}
                avatarFallback={post.name.slice(0, 2).toUpperCase()}
                name={post.name}
                profileId={post.authorId}
                community={nation.name}
                timestamp={post.time}
                body={post.text}
                imageSrc={post.image}
                videoSrc={post.video}
                likesCount={post.likes.toLocaleString()}
                commentsCount={String(post.comments)}
                sharesCount={String(post.shares)}
                onCardClick={post.video ? () => setVideoModalId(String(post.id)) : undefined}
              />
            ),
          )}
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
        <NationEventsTab nationId={nation.id} />
      )}

      {activeTab === 4 && (
        <NationLeaderboard nationId={nation.id} primaryColor={nation.primaryColor} highlightUserId={highlightUser} />
      )}

      {activeTab === 5 && (
        <NationSettings nation={nation} />
      )}

      {videoModalId && nationVideoItems.length > 0 && (
        <VideoFeedModal
          items={nationVideoItems}
          startId={videoModalId}
          onClose={() => setVideoModalId(null)}
        />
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

        {/* 2-column layout — centered to 1440px */}
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">

            {/* Left sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>

            {/* Center — Nation detail (fills remaining space) */}
            <div className="flex-1 min-w-0 overflow-y-auto bg-white dark:bg-neutral-950">
              <div className="flex flex-col w-full">
                <NationContent nationId={params.id} rosterLayout="grid" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
