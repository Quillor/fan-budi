import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { AppHeaderSection } from "./sections/AppHeaderSection";
import { FeaturedInterviewSection } from "./sections/FeaturedInterviewSection";
import { FeedTitleSection } from "./sections/FeedTitleSection";
import { LiveGamePromoSection } from "./sections/LiveGamePromoSection";
import { MainFeedSection } from "./sections/MainFeedSection";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { PostActionsSection } from "./sections/PostActionsSection";
import { PostBodySection } from "./sections/PostBodySection";
import { PostCommentsSection } from "./sections/PostCommentsSection";
import { PostContentSection } from "./sections/PostContentSection";
import { PostFooterSection } from "./sections/PostFooterSection";
import { PostHeaderSection } from "./sections/PostHeaderSection";
import { PostImageSection } from "./sections/PostImageSection";
import { PostMediaSection } from "./sections/PostMediaSection";
import { PostMetadataSection } from "./sections/PostMetadataSection";
import { PostReactionsSection } from "./sections/PostReactionsSection";
import { PostStatsSection } from "./sections/PostStatsSection";
import { PostTextSection } from "./sections/PostTextSection";
import { PostTimestampSection } from "./sections/PostTimestampSection";
import { PostTitleSection } from "./sections/PostTitleSection";
import { PostWrapperSection } from "./sections/PostWrapperSection";
import { SponsoredContentSection } from "./sections/SponsoredContentSection";
import { TrendingTopicsSection } from "./sections/TrendingTopicsSection";
import { UserAvatarSection } from "./sections/UserAvatarSection";
import { UserInfoSection } from "./sections/UserInfoSection";
import { UserPostSection } from "./sections/UserPostSection";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { PostModal } from "@/components/PostModal";
import { PostComposer } from "@/components/PostComposer";
import { feedStore, subscribeToFeed, NewPost } from "@/store/feedStore";
import { followStore, subscribeToFollow } from "@/store/followStore";
import { getProfileById, Profile, ProfilePost } from "@/data/profiles";
import { TvIcon, MapPinIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function ClickablePost({
  postId,
  children,
  onOpen,
}: {
  postId: string;
  children: React.ReactNode;
  onOpen?: (id: string) => void;
}) {
  const [, navigate] = useLocation();
  return (
    <div
      className="cursor-pointer w-full"
      onClick={() => (onOpen ? onOpen(postId) : navigate(`/post/${postId}`))}
    >
      {children}
    </div>
  );
}

function FeedContent({ onPostClick }: { onPostClick?: (id: string) => void }) {
  return (
    <>
      <FeedTitleSection />

      <ClickablePost postId="fanbudi-live-game" onOpen={onPostClick}>
        <PostBodySection />
      </ClickablePost>

      <ClickablePost postId="jaccob-slavin-suggested" onOpen={onPostClick}>
        <LiveGamePromoSection />
      </ClickablePost>

      <ClickablePost postId="emma-roberts-sleigh" onOpen={onPostClick}>
        <PostWrapperSection />
      </ClickablePost>

      <TrendingTopicsSection />

      <ClickablePost postId="isabella-davis-cheaters" onOpen={onPostClick}>
        <MainFeedSection />
      </ClickablePost>

      <ClickablePost postId="ryan-walker-post" onOpen={onPostClick}>
        <PostActionsSection />
      </ClickablePost>

      <ClickablePost postId="samuel-parker-post" onOpen={onPostClick}>
        <PostHeaderSection />
      </ClickablePost>

      <ClickablePost postId="isaiah-johnson-duke" onOpen={onPostClick}>
        <UserPostSection />
      </ClickablePost>

      <ClickablePost postId="seth-jarvis-thanks" onOpen={onPostClick}>
        <PostFooterSection />
      </ClickablePost>

      <ClickablePost postId="aiden-garcia-horsing" onOpen={onPostClick}>
        <PostCommentsSection />
      </ClickablePost>

      <PostContentSection />
      <PostImageSection />
      <PostMediaSection />
      <PostMetadataSection />
      <PostReactionsSection />
      <PostStatsSection />
      <PostTextSection />
      <PostTimestampSection />
      <PostTitleSection />
      <UserAvatarSection />
      <UserInfoSection />
      <SponsoredContentSection />
      <FeaturedInterviewSection />
    </>
  );
}

/* ─── Render a user-created post card ─── */
function UserPostCard({ post }: { post: NewPost }) {
  return (
    <div className="flex flex-col w-full px-4 py-3 border-b border-neutral-100 bg-white">
      <div className="flex items-start gap-2.5">
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarImage src={post.avatar} alt={post.name} className="object-cover" />
          <AvatarFallback className="text-xs">ME</AvatarFallback>
        </Avatar>
        <div className="flex flex-col flex-1 min-w-0 gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-bold text-neutral-900">{post.name}</span>
            <span className="text-[11px] text-neutral-400">{post.time}</span>
          </div>
          {post.nationName && (
            <span className="text-[11px] text-neutral-500 font-medium">{post.nationName}</span>
          )}
          <p className="text-[14px] text-neutral-800 leading-relaxed mt-0.5">{post.text}</p>
          {post.image && (
            <img src={post.image} alt="post media" className="mt-2 w-full max-h-[300px] object-cover rounded-xl" />
          )}
          {post.video && (
            <video src={post.video} className="mt-2 w-full max-h-[300px] rounded-xl" controls />
          )}
          {/* Meta pills */}
          <div className="flex flex-wrap gap-1.5 mt-1">
            {post.tags.map((t) => (
              <span key={t} className="text-[11px] text-blue-600 font-medium">@{t}</span>
            ))}
            {post.location && (
              <span className="flex items-center gap-1 text-[11px] text-green-600 font-medium">
                <MapPinIcon className="w-3 h-3" />{post.location}
              </span>
            )}
            {post.gameName && (
              <span className="flex items-center gap-1 text-[11px] text-red-600 font-medium">
                <TvIcon className="w-3 h-3" />{post.gameName}
              </span>
            )}
          </div>
          {/* Action row */}
          <div className="flex items-center gap-3 mt-1 text-neutral-400">
            <button className="flex items-center gap-1 text-[11px] hover:text-red-500 transition-colors">
              <i className="fa-regular fa-heart text-[12px]" /> {post.likes}
            </button>
            <button className="flex items-center gap-1 text-[11px] hover:text-blue-500 transition-colors">
              <i className="fa-regular fa-comment text-[12px]" /> {post.comments}
            </button>
            <button className="flex items-center gap-1 text-[11px] hover:text-green-500 transition-colors">
              <i className="fa-solid fa-share text-[11px]" /> {post.shares}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── A single post card from a followed athlete's profile ─── */
function FollowedPostCard({ post, profile }: { post: ProfilePost; profile: Profile }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-col w-full px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950">
      <div className="flex items-start gap-2.5">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
        <div className="flex flex-col flex-1 min-w-0 gap-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[13px] font-bold text-neutral-900 dark:text-white">{profile.name}</span>
            {profile.verified && (
              <i className="fa-solid fa-circle-check text-[10px] text-red-600" />
            )}
            {post.nationLabel && (
              <span className="text-[11px] text-neutral-400">in {post.nationLabel}</span>
            )}
            <span className="ml-auto text-[11px] text-neutral-400 dark:text-neutral-500">{post.time ?? "recently"}</span>
          </div>
          {post.caption && (
            <p className="text-[13px] text-neutral-800 dark:text-neutral-300 leading-relaxed">{post.caption}</p>
          )}
          {post.image && (
            <img
              src={post.image}
              alt=""
              className="mt-1.5 w-full max-h-[280px] object-cover rounded-xl"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          )}
          <div className="flex items-center gap-4 mt-1.5 text-neutral-400 dark:text-neutral-500">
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

/* ─── Section showing recent posts from all followed profiles ─── */
function FollowedFeedSection() {
  const [followedIds, setFollowedIds] = useState<string[]>(() => followStore.getFollowed());

  useEffect(() => {
    return subscribeToFollow(() => setFollowedIds([...followStore.getFollowed()]));
  }, []);

  const followedProfiles = followedIds
    .map((id) => getProfileById(id))
    .filter((p): p is Profile => p !== undefined);

  if (followedProfiles.length === 0) return null;

  const recentPosts: { post: ProfilePost; profile: Profile }[] = [];
  for (const profile of followedProfiles) {
    for (const post of profile.posts.slice(0, 3)) {
      recentPosts.push({ post, profile });
    }
  }

  return (
    <div className="flex flex-col">
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-2">
        <span className="text-xs font-semibold text-neutral-950 dark:text-white uppercase tracking-widest">
          Following
        </span>
      </div>
      {recentPosts.map(({ post, profile }) => (
        <FollowedPostCard key={`${profile.id}-${post.id}`} post={post} profile={profile} />
      ))}
    </div>
  );
}

export const Home = (): JSX.Element => {
  const [openPostId, setOpenPostId] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [userPosts, setUserPosts] = useState<NewPost[]>([...feedStore.posts]);

  useEffect(() => {
    return subscribeToFeed(() => setUserPosts([...feedStore.posts]));
  }, []);

  const openComposer = () => setComposerOpen(true);
  const closeComposer = () => setComposerOpen(false);

  return (
    <>
      {/* ─── MOBILE layout (hidden on lg+) ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen items-start bg-white dark:bg-neutral-950 overflow-hidden relative">
        {/* Fixed app header */}
        <div className="fixed top-0 left-0 w-full z-40 bg-white dark:bg-neutral-950 shadow-sm dark:shadow-neutral-900">
          <AppHeaderSection />
        </div>

        {/* Scrollable feed — padded for fixed header + bottom nav */}
        <div className="flex flex-col w-full items-start pt-[40px] pb-[56px] overflow-y-auto">
          {/* User-created posts appear at the top */}
          {userPosts.filter((p) => p.variant === "create").map((p) => (
            <UserPostCard key={p.id} post={p} />
          ))}
          <FollowedFeedSection />
          <FeedContent />
        </div>

        {/* Fixed mobile nav */}
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection onCreateClick={openComposer} />
        </div>
      </div>

      {/* ─── DESKTOP layout (hidden below lg) ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        {/* Fixed full-width top nav */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav onCreateClick={openComposer} />
        </div>

        {/* 3-column layout below the nav — centered to 1440px */}
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">

            {/* Left sidebar — Nations (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>

            {/* Center feed — scrollable */}
            <div className="flex-1 min-w-0 overflow-y-auto bg-white dark:bg-neutral-950">
              <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-2">
                <span className="text-xs font-semibold text-neutral-950 dark:text-white uppercase tracking-widest">
                  Home Feed
                </span>
              </div>
              <div className="flex flex-col w-full max-w-[696px] mx-auto">
                {userPosts.filter((p) => p.variant === "create").map((p) => (
                  <UserPostCard key={p.id} post={p} />
                ))}
                <FollowedFeedSection />
                <FeedContent onPostClick={(id) => setOpenPostId(id)} />
              </div>
            </div>

            {/* Right sidebar — Games (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800">
              <GamesSidebar />
            </div>
          </div>
        </div>

        {/* Post modal — desktop only */}
        {openPostId && (
          <PostModal postId={openPostId} onClose={() => setOpenPostId(null)} />
        )}
      </div>

      {/* Global create composer */}
      {composerOpen && (
        <PostComposer variant="create" onClose={closeComposer} />
      )}
    </>
  );
};
