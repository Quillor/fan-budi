import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { AppHeaderSection } from "./sections/AppHeaderSection";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { PostContentSection } from "./sections/PostContentSection";
import { PostImageSection } from "./sections/PostImageSection";
import { PostMediaSection } from "./sections/PostMediaSection";
import { PostMetadataSection } from "./sections/PostMetadataSection";
import { PostReactionsSection } from "./sections/PostReactionsSection";
import { PostStatsSection } from "./sections/PostStatsSection";
import { PostTimestampSection } from "./sections/PostTimestampSection";
import { PostTitleSection } from "./sections/PostTitleSection";
import { SponsoredContentSection } from "./sections/SponsoredContentSection";
import { TrendingTopicsSection } from "./sections/TrendingTopicsSection";
import { UserAvatarSection } from "./sections/UserAvatarSection";
import { UserInfoSection } from "./sections/UserInfoSection";
import { FeaturedInterviewSection } from "./sections/FeaturedInterviewSection";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { PostModal } from "@/components/PostModal";
import { PostComposer } from "@/components/PostComposer";
import { PostCard } from "@/components/PostCard";
import { PollCard } from "@/components/PollCard";
import { VideoFeedModal, VideoPostItem } from "@/components/VideoFeedModal";
import { feedStore, subscribeToFeed, NewPost } from "@/store/feedStore";
import { followStore, subscribeToFollow } from "@/store/followStore";
import { getProfileById, getProfileByName, Profile, ProfilePost } from "@/data/profiles";
import { posts as allPosts } from "@/data/posts";
import { TrophyIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

/* ─── Build video items list from posts that have a video ─── */
const videoItems: VideoPostItem[] = allPosts
  .filter((p) => !!p.video)
  .map((p) => ({
    id: p.id,
    src: p.video!,
    author: p.name,
    authorAvatar: p.avatar,
    community: p.community,
    body: p.text,
    likes: p.likes,
    comments: p.comments,
    shares: p.shares,
  }));

/* ─── Map badge string → PostCard variant ─────────────────────── */
const BADGE_VARIANT = {
  Athlete:  "athlete",
  MVP:      "mvp",
  Sponsored:"sponsored",
} as const;

type BadgeKey = keyof typeof BADGE_VARIANT;

/* ─── Build a PostCard from a post in posts.ts ─────────────────── */
function FeedPostCard({
  postId,
  onCardClick,
}: {
  postId: string;
  onCardClick?: () => void;
}) {
  const post = allPosts.find((p) => p.id === postId);
  if (!post) return null;

  const badges = post.badge
    ? [{ icon: TrophyIcon, label: post.badge, variant: BADGE_VARIANT[post.badge as BadgeKey] ?? "default" as const }]
    : undefined;

  const matchedProfile = getProfileByName(post.name);

  if (post.poll) {
    return (
      <PollCard
        postId={post.id}
        avatarSrc={post.avatar}
        avatarAlt={post.name}
        avatarFallback={post.name.slice(0, 2).toUpperCase()}
        name={post.name}
        profileId={matchedProfile?.id}
        verified={post.verified}
        community={post.community}
        timestamp={post.time}
        badges={badges}
        body={post.text}
        options={post.poll.options}
        totalVotes={post.poll.totalVotes}
        userVotedIndex={post.poll.userVotedIndex}
        closed={post.poll.closed}
        winnerIndex={post.poll.winnerIndex}
        likesCount={post.likes}
        commentsCount={post.comments}
        sharesCount={post.shares}
        onCardClick={onCardClick}
      />
    );
  }

  return (
    <PostCard
      postId={post.id}
      avatarSrc={post.avatar}
      avatarAlt={post.name}
      avatarFallback={post.name.slice(0, 2).toUpperCase()}
      name={post.name}
      profileId={matchedProfile?.id}
      verified={post.verified}
      community={post.community}
      timestamp={post.time}
      badges={badges}
      body={post.text}
      imageSrc={post.image}
      aspectRatio={post.aspectRatio}
      videoSrc={post.video}
      likesCount={post.likes}
      commentsCount={post.comments}
      sharesCount={post.shares}
      onCardClick={onCardClick}
    />
  );
}

/* ─── Feed content ────────────────────────────────────────────── */
function FeedContent({ onPostClick }: { onPostClick?: (id: string) => void }) {
  const oc = (id: string) => (onPostClick ? () => onPostClick(id) : undefined);

  return (
    <>

      <FeedPostCard postId="fanbudi-live-game"         onCardClick={oc("fanbudi-live-game")} />
      <FeedPostCard postId="jaccob-slavin-suggested"   onCardClick={oc("jaccob-slavin-suggested")} />
      <FeedPostCard postId="marcus-thompson-sleigh"        onCardClick={oc("marcus-thompson-sleigh")} />

      <TrendingTopicsSection />

      <FeedPostCard postId="poll-celtics-lakers"          onCardClick={oc("poll-celtics-lakers")} />

      <FeedPostCard postId="curry-49-warriors"           onCardClick={oc("curry-49-warriors")} />
      <FeedPostCard postId="unc-sdsu-blowout"            onCardClick={oc("unc-sdsu-blowout")} />
      <FeedPostCard postId="clemson-mascot-meme"         onCardClick={oc("clemson-mascot-meme")} />
      <FeedPostCard postId="terrence-mitchell-duke"        onCardClick={oc("terrence-mitchell-duke")} />
      <FeedPostCard postId="seth-jarvis-thanks"         onCardClick={oc("seth-jarvis-thanks")} />
      <FeedPostCard postId="poll-mvp-race"               onCardClick={oc("poll-mvp-race")} />
      <FeedPostCard postId="lebron-second-decision"      onCardClick={oc("lebron-second-decision")} />
      <FeedPostCard postId="caniacs-sizzle-reel"        onCardClick={oc("caniacs-sizzle-reel")} />
      <FeedPostCard postId="duke-interview-full"        onCardClick={oc("duke-interview-full")} />
      <FeedPostCard postId="duke-interview-clip1"       onCardClick={oc("duke-interview-clip1")} />
      <FeedPostCard postId="wolfpack-touchdown"         onCardClick={oc("wolfpack-touchdown")} />
      <FeedPostCard postId="poll-canes-cup"              onCardClick={oc("poll-canes-cup")} />
      <FeedPostCard postId="wolfpack-goat-moments"      onCardClick={oc("wolfpack-goat-moments")} />

      <PostContentSection />
      <PostImageSection />
      <PostMediaSection />
      <PostMetadataSection />
      <PostReactionsSection />
      <PostStatsSection />

      {/* Extra PostCard not in posts.ts (design mock) */}
      <PostCard
        avatarSrc="/figmaAssets/image-9.png"
        avatarAlt="Madison Reed"
        avatarFallback="MR"
        name="Madison Reed"
        community="NCSU Wolfpack"
        timestamp="10hrs"
        badges={[{ icon: TrophyIcon, label: "MVP", variant: "mvp" }]}
        body="PACK BEATS UNC 42-19 FOR THE FIFTH STRAIGHT YEAR!!! Caden Fordham and the defense LOCKED DOWN Kenan Stadium. Wolfpack fans stormed the field in Chapel Hill. Pack Pride NEVER fades! 🐺🔴 #GoPack #RivalryWeek"
        imageSrc="https://dxbhsrqyrr690.cloudfront.net/sidearm.nextgen.sites/gopack.com/images/2025/11/30/MWJ_0275.jpg"
        likesCount="2.3k"
        commentsCount="112"
        sharesCount="440"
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

/* ─── User-created post card ──────────────────────────────────── */
function UserPostCard({ post }: { post: NewPost }) {
  if (post.poll) {
    return (
      <PollCard
        avatarSrc={post.avatar}
        avatarAlt={post.name}
        avatarFallback={post.name.slice(0, 2).toUpperCase()}
        name={post.name}
        community={post.nationName ?? post.community}
        timestamp={post.time}
        body={post.text}
        options={post.poll.options}
        totalVotes={post.poll.totalVotes}
        userVotedIndex={post.poll.userVotedIndex}
        closed={post.poll.closed}
        winnerIndex={post.poll.winnerIndex}
        likesCount={String(post.likes)}
        commentsCount={String(post.comments)}
        sharesCount={String(post.shares)}
      />
    );
  }
  return (
    <PostCard
      avatarSrc={post.avatar}
      avatarAlt={post.name}
      avatarFallback={post.name.slice(0, 2).toUpperCase()}
      name={post.name}
      community={post.nationName ?? post.community}
      timestamp={post.time}
      body={post.text}
      imageSrc={post.image}
      likesCount={String(post.likes)}
      commentsCount={String(post.comments)}
      sharesCount={String(post.shares)}
    />
  );
}

/* ─── Followed athlete post card ──────────────────────────────── */
function FollowedPostCard({ post, profile }: { post: ProfilePost; profile: Profile }) {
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
      body={post.caption}
      imageSrc={post.image}
      likesCount={post.likes}
      commentsCount={post.comments}
      sharesCount="0"
    />
  );
}

/* ─── Recent posts from followed profiles ─────────────────────── */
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
        <span className="type-mini-bold text-ink-primary uppercase tracking-widest">Following</span>
      </div>
      {recentPosts.map(({ post, profile }) => (
        <FollowedPostCard key={`${profile.id}-${post.id}`} post={post} profile={profile} />
      ))}
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────── */
export const Home = (): JSX.Element => {
  const [openPostId, setOpenPostId] = useState<string | null>(null);
  const [videoModalId, setVideoModalId] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [userPosts, setUserPosts] = useState<NewPost[]>([...feedStore.posts]);

  const handlePostClick = (id: string) => {
    const post = allPosts.find((p) => p.id === id);
    if (post?.video) {
      setVideoModalId(id);
    } else {
      setOpenPostId(id);
    }
  };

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
          <FeedContent onPostClick={handlePostClick} />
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
                <span className="type-mini-bold text-ink-primary uppercase tracking-widest">Home Feed</span>
              </div>
              <div className="flex flex-col w-full max-w-[696px] mx-auto">
                {userPosts.filter((p) => p.variant === "create").map((p) => (
                  <UserPostCard key={p.id} post={p} />
                ))}
                <FollowedFeedSection />
                <FeedContent onPostClick={handlePostClick} />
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

      {videoModalId && videoItems.length > 0 && (
        <VideoFeedModal
          items={videoItems}
          startId={videoModalId}
          onClose={() => setVideoModalId(null)}
        />
      )}

      {composerOpen && (
        <PostComposer variant="create" onClose={closeComposer} />
      )}
    </>
  );
};
