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
    <div className="flex flex-col w-[375px] min-h-[812px] items-start bg-white overflow-hidden relative">
      {/* Fixed status bar overlay */}
      <div className="flex flex-col w-[375px] h-[50px] items-start pt-[21px] pb-0 px-0 fixed top-0 left-0 z-50 bg-white">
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

      {/* Main scrollable content area with top padding to account for fixed status bar */}
      <div className="flex flex-col w-full items-start pt-[51px] pb-0 px-0">
        {/* App header */}
        <AppHeaderSection />

        {/* Feed title */}
        <FeedTitleSection />

        {/* Main content sections */}
        <div className="flex flex-col w-full items-start relative flex-[0_0_auto]">
          <PostBodySection />
          <PostWrapperSection />
          <MobileNavigationSection />
          <LiveGamePromoSection />
          <PostFooterSection />
          <UserInfoSection />
          <PostMediaSection />
          <PostMetadataSection />
          <UserPostSection />
          <MainFeedSection />
          <PostActionsSection />
          <PostCommentsSection />
          <PostHeaderSection />
          <SponsoredContentSection />
          <FeaturedInterviewSection />
          <PostContentSection />
          <PostTextSection />
          <PostReactionsSection />
          <PostStatsSection />
          <UserAvatarSection />
          <PostTimestampSection />
          <PostImageSection />
          <TrendingTopicsSection />
          <PostTitleSection />
        </div>
      </div>
    </div>
  );
};
