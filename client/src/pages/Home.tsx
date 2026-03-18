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

        {/* Feed posts and sections in order */}
        <PostBodySection />
        <LiveGamePromoSection />
        <PostWrapperSection />
        <TrendingTopicsSection />
        <MainFeedSection />
        <PostActionsSection />
        <PostHeaderSection />
        <UserPostSection />
        <PostFooterSection />
        <PostCommentsSection />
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
