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

function FeedContent() {
  return (
    <>
      <FeedTitleSection />

      <ClickablePost postId="fanbudi-live-game">
        <PostBodySection />
      </ClickablePost>

      <ClickablePost postId="jaccob-slavin-suggested">
        <LiveGamePromoSection />
      </ClickablePost>

      <ClickablePost postId="emma-roberts-sleigh">
        <PostWrapperSection />
      </ClickablePost>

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

export const Home = (): JSX.Element => {
  return (
    <>
      {/* ─── MOBILE layout (hidden on lg+) ─── */}
      <div className="flex lg:hidden flex-col w-full min-h-screen items-start bg-white overflow-hidden relative">
        {/* Fixed app header */}
        <div className="fixed top-0 left-0 w-full z-40 bg-white shadow-sm">
          <AppHeaderSection />
        </div>

        {/* Scrollable feed — padded for fixed header + bottom nav */}
        <div className="flex flex-col w-full items-start pt-[40px] pb-[56px] overflow-y-auto">
          <FeedContent />
        </div>

        {/* Fixed mobile nav */}
        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* ─── DESKTOP layout (hidden below lg) ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white">
        {/* Fixed full-width top nav */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-white">
          <DesktopNav />
        </div>

        {/* 3-column layout below the nav */}
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0">
          {/* Left sidebar — Nations (340px) */}
          <div className="w-[340px] flex-shrink-0 overflow-y-auto border-r border-neutral-200">
            <NationsSidebar />
          </div>

          {/* Center feed — scrollable */}
          <div className="flex-1 overflow-y-auto bg-white">
            {/* "HOME FEED" section title */}
            <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-4 py-2">
              <span className="text-xs font-semibold text-neutral-950 uppercase tracking-widest">
                Home Feed
              </span>
            </div>

            {/* Posts — same data as mobile, max-width constrained to match Figma */}
            <div className="flex flex-col w-full max-w-[696px] mx-auto">
              <FeedContent />
            </div>
          </div>

          {/* Right sidebar — Games (340px) */}
          <div className="w-[340px] flex-shrink-0 overflow-y-auto border-l border-neutral-200">
            <GamesSidebar />
          </div>
        </div>
      </div>
    </>
  );
};
