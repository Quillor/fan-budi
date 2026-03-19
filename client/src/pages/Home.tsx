import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { AppHeaderSection } from "./sections/AppHeaderSection";
import { FeaturedInterviewSection } from "./sections/FeaturedInterviewSection";
import { FeedTitleSection } from "./sections/FeedTitleSection";
import { LiveGamePromoSection } from "./sections/LiveGamePromoSection";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { PostBodySection } from "./sections/PostBodySection";
import { PostCommentsSection } from "./sections/PostCommentsSection";
import { PostContentSection } from "./sections/PostContentSection";
import { PostFooterSection } from "./sections/PostFooterSection";
import { PostImageSection } from "./sections/PostImageSection";
import { PostMediaSection } from "./sections/PostMediaSection";
import { PostMetadataSection } from "./sections/PostMetadataSection";
import { PostReactionsSection } from "./sections/PostReactionsSection";
import { PostStatsSection } from "./sections/PostStatsSection";
import { PostTimestampSection } from "./sections/PostTimestampSection";
import { PostTitleSection } from "./sections/PostTitleSection";
import { PostWrapperSection } from "./sections/PostWrapperSection";
import { SponsoredContentSection } from "./sections/SponsoredContentSection";
import { TrendingTopicsSection } from "./sections/TrendingTopicsSection";
import { UserAvatarSection } from "./sections/UserAvatarSection";
import { UserInfoSection } from "./sections/UserInfoSection";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { PostModal } from "@/components/PostModal";
import { PostComposer } from "@/components/PostComposer";
/* PostCard replaces: MainFeedSection, PostActionsSection,
   PostHeaderSection, PostTextSection, UserPostSection */
import { PostCard } from "@/components/PostCard";
import { feedStore, subscribeToFeed, NewPost } from "@/store/feedStore";
import { followStore, subscribeToFollow } from "@/store/followStore";
import { getProfileById, Profile, ProfilePost } from "@/data/profiles";
import { TvIcon, MapPinIcon, TrophyIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

/* ─── Clickable post wrapper ────────────────────────────────── */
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

/* ─── Feed content (Figma design reference posts) ─────────── */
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

      {/* ── PostCard replaces MainFeedSection ── */}
      <ClickablePost postId="isabella-davis-cheaters" onOpen={onPostClick}>
        <PostCard
          avatarSrc="/figmaAssets/image-7.png"
          avatarAlt="Isabella Davis"
          avatarFallback="ID"
          name="Isabella Davis"
          profileId="isabella-davis"
          community="Caniacs Nation"
          timestamp="9hrs"
          body="CHEATERS NEVER WIN!"
          imageSrc="url(../figmaAssets/-imageurl-3.png)"
        />
      </ClickablePost>

      {/* ── PostCard replaces PostActionsSection ── */}
      <ClickablePost postId="ryan-walker-post" onOpen={onPostClick}>
        <PostCard
          avatarSrc="/figmaAssets/image-22.png"
          avatarAlt="Ryan Walker"
          avatarFallback="RW"
          name="Ryan Walker"
          profileId="ryan-walker"
          community="NCSU Wolfpack"
          timestamp="1hr"
          body="Way to go, Wolfpack! Let's make it happen!"
          imageSrc="url(..//figmaAssets/-imageurl-15.png)"
        />
      </ClickablePost>

      {/* ── PostCard replaces PostHeaderSection ── */}
      <ClickablePost postId="samuel-parker-post" onOpen={onPostClick}>
        <PostCard
          avatarSrc="/figmaAssets/image-25.png"
          avatarAlt="Samuel Parker"
          avatarFallback="SP"
          name="Samuel Parker"
          profileId="samuel-parker"
          community="Duke Nation"
          timestamp="7hrs"
          body="Duke is crushing it this season! They have elite length defensively and Boozer is insane. Pat Ngongba and Isaiah Evans also look great."
          imageSrc="url(../figmaAssets/-imageurl-18.png)"
        />
      </ClickablePost>

      {/* ── PostCard replaces UserPostSection ── */}
      <ClickablePost postId="isaiah-johnson-duke" onOpen={onPostClick}>
        <PostCard
          avatarSrc="/figmaAssets/image-14.png"
          avatarAlt="Isaiah Johnson"
          avatarFallback="IJ"
          name="Isaiah Johnson"
          profileId="isaiah-johnson"
          verified
          community="Duke Nation"
          timestamp="2hrs"
          badges={[{ icon: TrophyIcon, label: "Athlete", variant: "athlete" }]}
          body="Big game tonight — let's go Blue Devils!"
          imageSrc="url(../figmaAssets/-imageurl-6.png)"
        />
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

      {/* ── PostCard replaces PostTextSection ── */}
      <PostCard
        avatarSrc="/figmaAssets/image-9.png"
        avatarAlt="Madison Reed"
        avatarFallback="MR"
        name="Madison Reed"
        community="NCSU Wolfpack"
        timestamp="10hrs"
        badges={[{ icon: TrophyIcon, label: "MVP", variant: "mvp" }]}
        body="NC State takes down No. 8 Georgia Tech, 48-36, with Caden Fordham picking off the final pass of the game. Wolfpack fans immediately rush the field. First win over a Top-10 opponent since beating No. 9 Clemson in 2021."
        imageSrc="url(../figmaAssets/-imageurl-4.png)"
      />

      <PostTimestampSection />
      <PostTitleSection />
      <UserAvatarSection />
      <UserInfoSection />
      <SponsoredContentSection />
      <FeaturedInterviewSection />
    </>
  );
}

/* ─── User-created post card (uses semantic tokens) ─────────── */
function UserPostCard({ post }: { post: NewPost }) {
  return (
    <div className="flex flex-col w-full px-4 py-3 border-b border-line bg-surface">
      <div className="flex items-start gap-2.5">
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarImage src={post.avatar} alt={post.name} className="object-cover" />
          <AvatarFallback className="type-mini">ME</AvatarFallback>
        </Avatar>
        <div className="flex flex-col flex-1 min-w-0 gap-1">
          <div className="flex items-center gap-2">
            <span className="type-small-bold text-ink-primary">{post.name}</span>
            <span className="type-mini text-ink-tertiary">{post.time}</span>
          </div>
          {post.nationName && (
            <span className="type-mini text-ink-secondary font-medium">{post.nationName}</span>
          )}
          <p className="type-small text-ink-secondary leading-relaxed mt-0.5">{post.text}</p>
          {post.image && (
            <img src={post.image} alt="post media" className="mt-2 w-full max-h-[300px] object-cover rounded-xl" />
          )}
          {post.video && (
            <video src={post.video} className="mt-2 w-full max-h-[300px] rounded-xl" controls />
          )}
          <div className="flex flex-wrap gap-1.5 mt-1">
            {post.tags.map((t) => (
              <span key={t} className="type-mini text-state-info-fg font-medium">@{t}</span>
            ))}
            {post.location && (
              <span className="flex items-center gap-1 type-mini text-state-success-fg font-medium">
                <MapPinIcon className="w-3 h-3" />{post.location}
              </span>
            )}
            {post.gameName && (
              <span className="flex items-center gap-1 type-mini text-brand font-medium">
                <TvIcon className="w-3 h-3" />{post.gameName}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1 text-ink-tertiary">
            <button className="flex items-center gap-1 type-mini hover:text-brand transition-colors">
              <i className="fa-regular fa-heart text-[12px]" /> {post.likes}
            </button>
            <button className="flex items-center gap-1 type-mini hover:text-state-info-fg transition-colors">
              <i className="fa-regular fa-comment text-[12px]" /> {post.comments}
            </button>
            <button className="flex items-center gap-1 type-mini hover:text-state-success-fg transition-colors">
              <i className="fa-solid fa-share text-[11px]" /> {post.shares}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Followed athlete post card (uses semantic tokens) ──────── */
function FollowedPostCard({ post, profile }: { post: ProfilePost; profile: Profile }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-col w-full px-4 py-3 border-b border-line bg-surface">
      <div className="flex items-start gap-2.5">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
        <div className="flex flex-col flex-1 min-w-0 gap-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="type-small-bold text-ink-primary">{profile.name}</span>
            {profile.verified && (
              <i className="fa-solid fa-circle-check text-[10px] text-brand" />
            )}
            {post.nationLabel && (
              <span className="type-mini text-ink-tertiary">in {post.nationLabel}</span>
            )}
            <span className="ml-auto type-mini text-ink-tertiary">{post.time ?? "recently"}</span>
          </div>
          {post.caption && (
            <p className="type-small text-ink-secondary leading-relaxed">{post.caption}</p>
          )}
          {post.image && (
            <img
              src={post.image}
              alt=""
              className="mt-1.5 w-full max-h-[280px] object-cover rounded-xl"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          )}
          <div className="flex items-center gap-4 mt-1.5 text-ink-tertiary">
            <button
              onClick={() => setLiked((l) => !l)}
              className={`flex items-center gap-1 type-mini transition-colors ${liked ? "text-brand" : "hover:text-brand"}`}
            >
              <i className={`${liked ? "fa-solid" : "fa-regular"} fa-heart text-[13px]`} />
              <span>{post.likes}</span>
            </button>
            <button className="flex items-center gap-1 type-mini hover:text-state-info-fg transition-colors">
              <i className="fa-regular fa-comment text-[13px]" />
              <span>{post.comments}</span>
            </button>
            <button className="flex items-center gap-1 type-mini hover:text-state-success-fg transition-colors">
              <i className="fa-solid fa-share text-[12px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Recent posts from followed profiles ────────────────────── */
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
      <div className="sticky top-0 z-10 bg-surface border-b border-line px-4 py-2">
        <span className="type-mini-bold text-ink-primary uppercase tracking-widest">
          Following
        </span>
      </div>
      {recentPosts.map(({ post, profile }) => (
        <FollowedPostCard key={`${profile.id}-${post.id}`} post={post} profile={profile} />
      ))}
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */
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
      {/* ─── MOBILE layout ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen items-start bg-surface overflow-hidden relative">
        <div className="fixed top-0 left-0 w-full z-40 bg-surface shadow-sm">
          <AppHeaderSection />
        </div>
        <div className="flex flex-col w-full items-start pt-[40px] pb-[56px] overflow-y-auto">
          {userPosts.filter((p) => p.variant === "create").map((p) => (
            <UserPostCard key={p.id} post={p} />
          ))}
          <FollowedFeedSection />
          <FeedContent />
        </div>
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection onCreateClick={openComposer} />
        </div>
      </div>

      {/* ─── DESKTOP layout ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-surface">
        <div className="fixed top-0 left-0 right-0 z-50 bg-surface">
          <DesktopNav onCreateClick={openComposer} />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-surface-raised justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-surface min-h-0">
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-line">
              <NationsSidebar />
            </div>
            <div className="flex-1 min-w-0 overflow-y-auto bg-surface">
              <div className="sticky top-0 z-10 bg-surface border-b border-line px-4 py-2">
                <span className="type-mini-bold text-ink-primary uppercase tracking-widest">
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
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-line">
              <GamesSidebar />
            </div>
          </div>
        </div>
        {openPostId && (
          <PostModal postId={openPostId} onClose={() => setOpenPostId(null)} />
        )}
      </div>

      {composerOpen && (
        <PostComposer variant="create" onClose={closeComposer} />
      )}
    </>
  );
};
