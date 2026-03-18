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
      {/* Fixed status bar at top */}
      <div className="flex flex-col w-full h-[50px] items-start pt-[21px] pb-0 px-0 fixed top-0 left-0 z-50 bg-white">
        <div className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex items-center justify-center gap-2.5 pl-4 pr-1.5 py-0 relative flex-1 grow">
            <div className="relative w-fit mt-[-1.00px] [font-family:'SF_Pro-Semibold',Helvetica] font-normal text-neutral-950 text-[17px] text-center tracking-[0] leading-[22px] whitespace-nowrap">
              9:41
            </div>
          </div>
          <div className="relative w-[124px] h-2.5" />
          <img
            className="relative flex-1 grow"
            alt="Levels"
            src="/figmaAssets/levels.svg"
          />
        </div>
      </div>

      {/* Fixed app header below status bar */}
      <div className="fixed top-[50px] left-0 w-full z-40 bg-white shadow-sm">
        <AppHeaderSection />
      </div>

      {/* Scrollable feed content — padded top (status + header) and bottom (mobile nav) */}
      <div className="flex flex-col w-full items-start pt-[90px] pb-[56px] overflow-y-auto">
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
