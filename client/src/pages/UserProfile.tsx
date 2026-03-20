import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";
import { getProfileById, Profile, ProfilePost } from "@/data/profiles";
import { followStore, subscribeToFollow } from "@/store/followStore";
import { PostCard } from "@/components/PostCard";
import { TrophyIcon } from "lucide-react";
import { getUserRankings, formatPoints, UserRanking } from "@/data/leaderboard";

/* ─── Map badge string → PostCard variant ─────────────────────── */
const BADGE_VARIANT = {
  Athlete:  "athlete",
  MVP:      "mvp",
  Sponsored:"sponsored",
} as const;
type BadgeKey = keyof typeof BADGE_VARIANT;

/* ─── Post card used inside the profile feed ─── */
function ProfilePostCard({ post, profile }: { post: ProfilePost; profile: Profile }) {
  const badges = profile.badge
    ? [{ icon: TrophyIcon, label: profile.badge, variant: BADGE_VARIANT[profile.badge as BadgeKey] ?? "default" as const }]
    : undefined;

  return (
    <PostCard
      avatarSrc={profile.avatar}
      avatarAlt={profile.name}
      avatarFallback={profile.name.slice(0, 2).toUpperCase()}
      name={profile.name}
      profileId={profile.id}
      verified={profile.verified}
      community={post.nationLabel ?? profile.community}
      timestamp={post.time ?? "recently"}
      badges={badges}
      body={post.caption}
      imageSrc={post.image}
      likesCount={post.likes}
      commentsCount={post.comments}
      sharesCount="0"
    />
  );
}

/* ─── Nation Rankings tab content ─── */
function NationRankingsTab({ profileId }: { profileId: string }) {
  const [, navigate] = useLocation();
  const rankings = getUserRankings(profileId);

  if (rankings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-2 text-neutral-400">
        <TrophyIcon className="w-7 h-7 opacity-40" />
        <p className="text-[13px]">No rankings yet</p>
      </div>
    );
  }

  const RANK_MEDAL = ["🥇", "🥈", "🥉"];

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <TrophyIcon className="w-4 h-4 text-amber-500" />
        <span className="text-[13px] font-bold text-neutral-900 dark:text-white">Your Nation Rankings</span>
      </div>
      <div className="flex flex-col">
        {rankings.map((r) => (
          <button
            key={r.nationId}
            data-testid={`ranking-${r.nationId}`}
            onClick={() => navigate(`/nation/${r.nationId}?tab=leaderboard&highlight=${profileId}`)}
            className="flex items-center gap-3 w-full text-left px-4 py-3.5 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
          >
            <div
              className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: r.primaryColor + "18" }}
            >
              <img
                src={r.nationLogo}
                alt={r.nationName}
                className="w-6 h-6 object-contain"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            </div>

            <div className="flex-1 min-w-0">
              <span className="text-[14px] font-semibold text-neutral-900 dark:text-white block truncate">
                {r.nationName}
              </span>
              <span className="text-[12px] text-neutral-500 dark:text-neutral-400">
                View full leaderboard
              </span>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[18px] leading-none">
                {r.rank <= 3 ? RANK_MEDAL[r.rank - 1] : `#${r.rank}`}
              </span>
              <span
                className="text-[13px] font-bold"
                style={{ color: r.primaryColor }}
              >
                {formatPoints(r.points)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── The scrollable center profile column content ─── */
function ProfileCenter({ profile }: { profile: Profile }) {
  const [following, setFollowing] = useState(() => followStore.isFollowing(profile.id));
  const [activeTab, setActiveTab] = useState<"posts" | "replies" | "media" | "rankings">("posts");
  const [showHeaderName, setShowHeaderName] = useState(false);
  const [, navigate] = useLocation();
  const nameRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return subscribeToFollow(() => setFollowing(followStore.isFollowing(profile.id)));
  }, [profile.id]);

  const handleScroll = useCallback(() => {
    if (!nameRef.current || !scrollRef.current) return;
    const nameRect = nameRef.current.getBoundingClientRect();
    const scrollRect = scrollRef.current.getBoundingClientRect();
    const headerBottom = scrollRect.top + 48;
    setShowHeaderName(nameRect.bottom < headerBottom);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleFollow = () => followStore.toggle(profile.id);

  const bannerStyle = profile.banner
    ? { backgroundImage: `url(${profile.banner})` }
    : {};
  const bannerClass = profile.banner
    ? "w-full h-[200px] bg-cover bg-center"
    : profile.bannerGradient
    ? `w-full h-[200px] bg-gradient-to-br ${profile.bannerGradient}`
    : "w-full h-[200px] bg-neutral-200";

  return (
    <div ref={scrollRef} className="flex flex-col h-full overflow-y-auto">
      {/* Sticky header bar */}
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between px-4 h-12 flex-shrink-0">
        <button
          onClick={() => window.history.back()}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          data-testid="button-back"
        >
          <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
        </button>
        <span
          className={`text-[14px] font-bold text-neutral-950 dark:text-white transition-opacity duration-200 ${showHeaderName ? "opacity-100" : "opacity-0"}`}
          data-testid="text-header-name"
        >
          {profile.name}
        </span>
        <button
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          data-testid="button-more"
        >
          <i className="fa-solid fa-ellipsis text-[14px] text-neutral-800 dark:text-white" />
        </button>
      </div>

      {/* Banner */}
      <div className={bannerClass} style={bannerStyle} />

      {/* Avatar overlapping banner */}
      <div className="relative px-4 pb-2 bg-white dark:bg-neutral-950">
        <div className="flex items-end justify-between -mt-10 mb-3">
          <div className="w-[76px] h-[76px] rounded-full border-4 border-white dark:border-neutral-950 overflow-hidden bg-neutral-100 dark:bg-neutral-800 flex-shrink-0 shadow-sm">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${profile.id}`;
              }}
            />
          </div>
          <div className="flex items-center gap-2 pt-12">
            <button className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-700 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
              <i className="fa-regular fa-envelope text-[14px] text-neutral-700 dark:text-neutral-300" />
            </button>
            <button
              onClick={handleFollow}
              className={`flex items-center gap-1.5 h-9 px-5 rounded-full text-[13px] font-semibold transition-colors ${
                following
                  ? "border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:bg-red-50 dark:hover:bg-red-950/30 hover:border-red-300 hover:text-red-600"
                  : "bg-red-600 hover:bg-red-700 text-white"
              }`}
            >
              {following ? (
                <><i className="fa-solid fa-check text-[11px]" />Following</>
              ) : (
                <><i className="fa-solid fa-user-plus text-[11px]" />Follow</>
              )}
            </button>
          </div>
        </div>

        <div ref={nameRef} className="flex items-center gap-1.5 mb-0.5">
          <span className="text-[16px] font-bold text-neutral-950 dark:text-white">{profile.name}</span>
          {profile.verified && <i className="fa-solid fa-circle-check text-[14px] text-red-600" />}
          {profile.badge && (
            <span className="text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full">
              {profile.badge}
            </span>
          )}
        </div>
        {profile.username && (
          <p className="text-[13px] text-neutral-500 dark:text-neutral-400 mb-1">{profile.username}</p>
        )}

        <button
          onClick={() => {
            const nationId = profile.posts[0]?.nation;
            if (nationId) navigate(`/nation/${nationId}`);
          }}
          className="inline-flex items-center gap-1 text-[12px] text-red-600 font-medium hover:underline mb-2"
        >
          <i className="fa-solid fa-flag text-[10px]" />
          {profile.community}
        </button>

        <p className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed mb-3">{profile.bio}</p>

        <div className="flex items-center gap-6 py-3 border-t border-neutral-100 dark:border-neutral-800">
          {[
            { label: "Posts",     value: profile.postsCount },
            { label: "Followers", value: profile.followers },
            { label: "Following", value: profile.following },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{value}</span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{label}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Tabs */}
      <div className="flex border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 sticky top-12 z-10">
        {(["posts", "replies", "media", "rankings"] as const).map((tab) => (
          <button
            key={tab}
            data-testid={`tab-${tab}`}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-[13px] font-semibold capitalize transition-colors border-b-2 ${
              activeTab === tab
                ? "border-red-600 text-red-600"
                : "border-transparent text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex flex-col">
        {activeTab === "posts" && profile.posts.map((post) => (
          <ProfilePostCard key={post.id} post={post} profile={profile} />
        ))}
        {activeTab === "replies" && (
          <div className="flex flex-col items-center justify-center py-16 gap-2 text-neutral-400">
            <i className="fa-regular fa-comment text-[28px]" />
            <p className="text-[13px]">No replies yet</p>
          </div>
        )}
        {activeTab === "media" && (
          <div className="grid grid-cols-3 gap-0.5">
            {profile.posts.filter((p) => p.image).map((post) => (
              <div key={post.id} className="relative aspect-square bg-neutral-100 overflow-hidden">
                <img
                  src={post.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
                <div className="absolute inset-0 hover:bg-black/10 transition-colors" />
              </div>
            ))}
          </div>
        )}
        {activeTab === "rankings" && (
          <NationRankingsTab profileId={profile.id} />
        )}
      </div>
    </div>
  );
}

/* ─── Main export ─── */
export const UserProfile = (): JSX.Element => {
  const params = useParams<{ id: string }>();

  const profile = getProfileById(params.id);

  if (!profile) {
    return (
      <div className="flex flex-col w-full min-h-screen items-center justify-center bg-white">
        <p className="text-neutral-500">Profile not found.</p>
        <button className="mt-4 text-red-500 underline" onClick={() => window.history.back()}>
          Go back
        </button>
      </div>
    );
  }

  return (
    <>
      {/* ─── DESKTOP (lg+) 3-column layout ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>
            <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
              <ProfileCenter profile={profile} />
            </div>
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>

      {/* ─── MOBILE (below lg) layout ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950 pb-[56px]">
        <ProfileCenter profile={profile} />
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>
    </>
  );
};
