import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { MobileNavigationSection } from "@/pages/sections/MobileNavigationSection";
import { getProfileById, Profile, ProfilePost } from "@/data/profiles";
import { followStore, subscribeToFollow } from "@/store/followStore";

/* ─── Post card used inside the profile feed ─── */
function ProfilePostCard({ post, profile }: { post: ProfilePost; profile: Profile }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-col w-full px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950">
      <div className="flex items-start gap-2.5">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-9 h-9 rounded-full object-cover flex-shrink-0"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
        <div className="flex flex-col flex-1 min-w-0 gap-1">
          {/* Author row */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[13px] font-bold text-neutral-900 dark:text-white leading-none">{profile.name}</span>
            {profile.verified && (
              <i className="fa-solid fa-circle-check text-[11px] text-red-600" />
            )}
            {post.nationLabel && (
              <span className="text-[11px] text-neutral-400 font-medium">in {post.nationLabel}</span>
            )}
            <span className="text-[11px] text-neutral-400 ml-auto">{post.time ?? "recently"}</span>
          </div>

          {/* Caption */}
          {post.caption && (
            <p className="text-[13px] text-neutral-800 dark:text-neutral-300 leading-relaxed">{post.caption}</p>
          )}

          {/* Image */}
          {post.image && (
            <img
              src={post.image}
              alt=""
              className="mt-1.5 w-full max-h-[320px] object-cover rounded-xl"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          )}

          {/* Action row */}
          <div className="flex items-center gap-4 mt-1.5 text-neutral-400">
            <button
              onClick={() => setLiked((l) => !l)}
              className={`flex items-center gap-1 text-[12px] transition-colors ${liked ? "text-red-500" : "hover:text-red-400"}`}
            >
              <i className={`${liked ? "fa-solid" : "fa-regular"} fa-heart text-[13px]`} />
              <span>{post.likes}</span>
            </button>
            <button className="flex items-center gap-1 text-[12px] hover:text-blue-400 transition-colors">
              <i className="fa-regular fa-comment text-[13px]" />
              <span>{post.comments}</span>
            </button>
            <button className="flex items-center gap-1 text-[12px] hover:text-green-400 transition-colors">
              <i className="fa-solid fa-share text-[12px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── The scrollable center profile column content ─── */
function ProfileCenter({ profile }: { profile: Profile }) {
  const [following, setFollowing] = useState(() => followStore.isFollowing(profile.id));
  const [activeTab, setActiveTab] = useState<"posts" | "replies" | "media">("posts");
  const [, navigate] = useLocation();

  useEffect(() => {
    return subscribeToFollow(() => setFollowing(followStore.isFollowing(profile.id)));
  }, [profile.id]);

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
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Sticky header bar */}
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between px-4 h-12 flex-shrink-0">
        <button
          onClick={() => window.history.back()}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <i className="fa-solid fa-chevron-left text-[13px] text-neutral-800 dark:text-white" />
        </button>
        <span className="text-[14px] font-bold text-neutral-950 dark:text-white">{profile.name}</span>
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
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
          {/* Follow + Message buttons */}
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
                <>
                  <i className="fa-solid fa-check text-[11px]" />
                  Following
                </>
              ) : (
                <>
                  <i className="fa-solid fa-user-plus text-[11px]" />
                  Follow
                </>
              )}
            </button>
          </div>
        </div>

        {/* Name + username + verified */}
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="text-[16px] font-bold text-neutral-950 dark:text-white">{profile.name}</span>
          {profile.verified && (
            <i className="fa-solid fa-circle-check text-[14px] text-red-600" />
          )}
          {profile.badge && (
            <span className="text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full">
              {profile.badge}
            </span>
          )}
        </div>
        {profile.username && (
          <p className="text-[13px] text-neutral-500 dark:text-neutral-400 mb-1">{profile.username}</p>
        )}

        {/* Community tag */}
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

        {/* Bio */}
        <p className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed mb-3">{profile.bio}</p>

        {/* Stats row */}
        <div className="flex items-center gap-6 py-3 border-t border-neutral-100 dark:border-neutral-800">
          {[
            { label: "Posts", value: profile.postsCount },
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
        {(["posts", "replies", "media"] as const).map((tab) => (
          <button
            key={tab}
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

      {/* Post feed */}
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
      </div>
    </div>
  );
}

/* ─── Main export ─── */
export const UserProfile = (): JSX.Element => {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();

  const profile = getProfileById(params.id);

  if (!profile) {
    return (
      <div className="flex flex-col w-full min-h-screen items-center justify-center bg-white">
        <p className="text-neutral-500">Profile not found.</p>
        <button
          className="mt-4 text-red-500 underline"
          onClick={() => window.history.back()}
        >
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
            {/* Left — Nations */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>
            {/* Center — Profile */}
            <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
              <ProfileCenter profile={profile} />
            </div>
            {/* Right — Games */}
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
