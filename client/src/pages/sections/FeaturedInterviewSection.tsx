import { useState } from "react";
import { useLocation } from "wouter";
import {
  ArrowUpIcon,
  LineChartIcon,
  PlayIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { PostCard } from "@/components/PostCard";
import { PostModal } from "@/components/PostModal";

const interviewCards = [
  {
    postId: "interview-seth-jarvis-season",
    authorImage: "/figmaAssets/image-17.png",
    authorName: "FanBudi Media",
    authorSub: "FanBudi",
    isVerified: false,
    isOfficialPage: false,
    timestamp: "1hr",
    description: "Exclusive interview with Seth Jarvis on his outlook this season.",
    coverImage: "/figmaAssets/-imageurl-11.png",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    postId: "interview-behind-the-storm",
    authorImage: "/figmaAssets/image-20.png",
    authorName: "Carolina Hurricanes",
    authorSub: null as string | null,
    isVerified: true,
    isOfficialPage: true,
    timestamp: "1hr",
    description: "Go Behind the Storm with the Carolina Hurricanes all season long",
    coverImage: "/figmaAssets/-imageurl-24.svg",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    postId: "interview-off-ice",
    authorImage: "/figmaAssets/image-19.png",
    authorName: "FanBudi Media",
    authorSub: "FanBudi",
    isVerified: false,
    isOfficialPage: false,
    timestamp: "1hr",
    description: "Interview with the team off the ice.",
    coverImage: "/figmaAssets/-imageurl-12.png",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    postId: "interview-ehlers-season",
    authorImage: "/figmaAssets/image-20.png",
    authorName: "Carolina Hurricanes",
    authorSub: null as string | null,
    isVerified: true,
    isOfficialPage: true,
    timestamp: "1hr",
    description: "Nikolaj Ehlers joins the show to discuss his season with the Carolina Hurricanes.",
    coverImage: "/figmaAssets/-imageurl-13.png",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    postId: "interview-miller",
    authorImage: "/figmaAssets/image-21.png",
    authorName: "FanBudi Media",
    authorSub: "FanBudi",
    isVerified: false,
    isOfficialPage: false,
    timestamp: "1hr",
    description: "An exclusive post-game interview with K'Andre Miller",
    coverImage: "/figmaAssets/-imageurl-14.png",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
];

export const FeaturedInterviewSection = (): JSX.Element => {
  const [, navigate] = useLocation();
  const [modalPostId, setModalPostId] = useState<string | null>(null);

  const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;

  const handlePostClick = (postId: string) => {
    if (isDesktop) {
      setModalPostId(postId);
    } else {
      window.scrollTo(0, 0);
      navigate(`/post/${postId}`);
    }
  };

  const seeAllInterviews = () => {
    window.scrollTo(0, 0);
    navigate(`/search?q=${encodeURIComponent("interview")}`);
  };

  return (
    <section className="flex flex-col items-start py-2 self-stretch w-full bg-neutral-100 dark:bg-neutral-900">
      <div className="flex flex-col items-start px-4 py-0 self-stretch w-full">
        <div className="inline-flex justify-center items-center gap-1">
          <PlayIcon className="w-4 h-4 text-neutral-600 fill-neutral-600" />
          <h3 className="font-heading-3 font-[number:var(--heading-3-font-weight)] text-neutral-950 dark:text-white text-[length:var(--heading-3-font-size)] tracking-[var(--heading-3-letter-spacing)] leading-[var(--heading-3-line-height)] whitespace-nowrap [font-style:var(--heading-3-font-style)]">
            INTERVIEWS
          </h3>
        </div>

        <div className="flex flex-col items-start gap-2 py-2 self-stretch w-full">
          <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
            <ArrowUpIcon className="w-2 h-2 text-neutral-600 dark:text-neutral-400" />
            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-300 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
              Trending conversations
            </span>
          </div>
          <p className="self-stretch font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-950 dark:text-neutral-200 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
            Top interviews with the Carolina Hurricanes
          </p>
        </div>
      </div>

      <ScrollArea className="w-full">
        <div className="flex items-start gap-2 pl-4 pr-4 py-0">
          {interviewCards.map((card) => (
            <div key={card.postId} className="w-[282px] flex-shrink-0" data-testid={`card-interview-${card.postId}`}>
              <PostCard
                postId={card.postId}
                avatarSrc={card.authorImage}
                avatarAlt={card.authorName}
                avatarFallback={card.authorName.slice(0, 2).toUpperCase()}
                name={card.authorName}
                verified={card.isVerified}
                community={card.isOfficialPage ? "Official page" : (card.authorSub ?? undefined)}
                timestamp={card.timestamp}
                body={card.description}
                imageSrc={card.coverImage}
                likesCount={card.likes}
                commentsCount={card.comments}
                sharesCount={card.shares}
                onCardClick={() => handlePostClick(card.postId)}
              />
            </div>
          ))}

          <Card className="flex-shrink-0 w-[194px] flex flex-col items-start justify-between p-4 self-stretch bg-white dark:bg-neutral-950 rounded-lg border border-solid border-neutral-200 dark:border-neutral-800 shadow-shadow-sm">
            <CardContent className="p-0 w-full h-full flex flex-col justify-between">
              <div className="flex flex-col items-start gap-2">
                <div className="w-24 h-24 flex items-center justify-center">
                  <LineChartIcon className="w-16 h-16 text-red-600" />
                </div>
              </div>
              <div
                role="button"
                onClick={seeAllInterviews}
                className="min-h-8 gap-1.5 px-3 py-[5.5px] self-stretch w-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center rounded-lg mt-4 cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
              >
                <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-900 dark:text-neutral-200 text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                  View trending topics
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="flex flex-col items-center justify-center gap-1 px-4 py-2 self-stretch w-full">
        <Button
          variant="outline"
          onClick={seeAllInterviews}
          data-testid="button-see-all-interviews"
          className="h-[38px] w-full gap-2 px-4 bg-[#ffffff1a] border border-solid border-neutral-300 dark:border-neutral-700 shadow-shadow-sm rounded-lg font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]"
        >
          See all interviews
        </Button>
      </div>

      {modalPostId && (
        <PostModal postId={modalPostId} onClose={() => setModalPostId(null)} />
      )}
    </section>
  );
};
