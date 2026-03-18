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

function ClickablePost({
  postId,
  children,
}: {
  postId: string;
  children: React.ReactNode;
}) {
  const [, navigate] = useLocation();
  return (
    <div
      className="cursor-pointer w-full"
      onClick={() => navigate(`/post/${postId}`)}
    >
      {children}
    </div>
  );
}

export const Home = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full min-h-screen items-start bg-white overflow-hidden relative">
      {/* Fixed app header at top */}
      <div className="fixed top-0 left-0 w-full z-40 bg-white shadow-sm">
        <AppHeaderSection />
      </div>

      {/* Scrollable feed content — padded top (header) and bottom (mobile nav) */}
      <div className="flex flex-col w-full items-start pt-[40px] pb-[56px] overflow-y-auto">
        {/* Feed title */}
        <FeedTitleSection />

        {/* Feed posts — each is clickable and navigates to its detail page */}
        <ClickablePost postId="fanbudi-live-game">
          <PostBodySection />
        </ClickablePost>

        <ClickablePost postId="jaccob-slavin-suggested">
          <LiveGamePromoSection />
        </ClickablePost>

        <ClickablePost postId="emma-roberts-sleigh">
          <PostWrapperSection />
        </ClickablePost>

        {/* Trending topics — not a post, no detail page */}
        <TrendingTopicsSection />

        <ClickablePost postId="isabella-davis-cheaters">
          <MainFeedSection />
        </ClickablePost>

        <ClickablePost postId="ryan-walker-post">
          <PostActionsSection />
        </ClickablePost>

        <ClickablePost postId="samuel-parker-post">
          <PostHeaderSection />
        </ClickablePost>

        <ClickablePost postId="isaiah-johnson-duke">
          <UserPostSection />
        </ClickablePost>

        <ClickablePost postId="seth-jarvis-thanks">
          <PostFooterSection />
        </ClickablePost>

        <ClickablePost postId="aiden-garcia-horsing">
          <PostCommentsSection />
        </ClickablePost>

        {/* Additional content sections — not individual posts */}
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
      </div>

      {/* Fixed mobile navigation at bottom */}
      <div className="fixed bottom-0 left-0 w-full z-50">
        <MobileNavigationSection />
      </div>
    </div>
  );
};
