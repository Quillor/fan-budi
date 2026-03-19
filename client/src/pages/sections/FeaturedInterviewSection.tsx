import {
  ArrowUpIcon,
  CheckCircleIcon,
  LineChartIcon,
  MessageCircleIcon,
  PlayIcon,
  SendIcon,
  TrophyIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

// Interview card data
const interviewCards = [
  {
    id: 1,
    authorImage: "/figmaAssets/image-17.png",
    authorImageStyle: "bg-[100%_100%]",
    authorName: "FanBudi Media",
    authorSub: "FanBudi",
    isVerified: false,
    isOfficialPage: false,
    timestamp: "1hr",
    description:
      "Exclusive interview with Seth Jarvis on his outlook this season.",
    coverImage: "url(../figmaAssets/-imageurl-11.png)",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 2,
    authorImage: "/figmaAssets/image-20.png",
    authorImageStyle: "bg-cover bg-[50%_50%]",
    authorName: "Carolina Hurricanes",
    authorSub: null,
    isVerified: true,
    isOfficialPage: true,
    timestamp: "1hr",
    description:
      "Go Behind the Storm with the Carolina Hurricanes all season long",
    coverImage: "url(/figmaAssets/-imageurl-24.svg)",
    coverBgStyle: "bg-cover bg-[50%_50%]",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 3,
    authorImage: "/figmaAssets/image-19.png",
    authorImageStyle: "bg-[100%_100%]",
    authorName: "FanBudi Media",
    authorSub: "FanBudi",
    isVerified: false,
    isOfficialPage: false,
    timestamp: "1hr",
    description: "Interview with the team off the ice.",
    coverImage: "url(../figmaAssets/-imageurl-12.png)",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 4,
    authorImage: "/figmaAssets/image-20.png",
    authorImageStyle: "bg-cover bg-[50%_50%]",
    authorName: "Carolina Hurricanes",
    authorSub: null,
    isVerified: true,
    isOfficialPage: true,
    timestamp: "1hr",
    description:
      "Nikolaj Ehlers joins the show to discuss his season with the Carolina Hurricanes.",
    coverImage: "url(../figmaAssets/-imageurl-13.png)",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 5,
    authorImage: "/figmaAssets/image-21.png",
    authorImageStyle: "bg-[100%_100%]",
    authorName: "FanBudi Media",
    authorSub: "FanBudi",
    isVerified: false,
    isOfficialPage: false,
    timestamp: "1hr",
    description: "An exclusive post-game interview with K'Andre Miller",
    coverImage: "url(../figmaAssets/-imageurl-14.png)",
    likes: "1.2k",
    comments: "85",
    shares: "572",
  },
];

export const FeaturedInterviewSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start py-2 self-stretch w-full bg-neutral-100 dark:bg-neutral-900">
      {/* Header */}
      <div className="flex flex-col items-start px-4 py-0 self-stretch w-full">
        {/* Title row */}
        <div className="inline-flex justify-center items-center gap-1">
          <PlayIcon className="w-4 h-4 text-neutral-600 fill-neutral-600" />
          <h3 className="font-heading-3 font-[number:var(--heading-3-font-weight)] text-neutral-950 dark:text-white text-[length:var(--heading-3-font-size)] tracking-[var(--heading-3-letter-spacing)] leading-[var(--heading-3-line-height)] whitespace-nowrap [font-style:var(--heading-3-font-style)]">
            INTERVIEWS
          </h3>
        </div>

        {/* Subtitle area */}
        <div className="flex flex-col items-start gap-2 py-2 self-stretch w-full">
          {/* Trending badge */}
          <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
            <ArrowUpIcon className="w-2 h-2 text-neutral-600 dark:text-neutral-400" />
            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-300 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
              Trending conversations
            </span>
          </div>

          {/* Description */}
          <p className="self-stretch font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-950 dark:text-neutral-200 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
            Top interviews with the Carolina Hurricanes
          </p>
        </div>
      </div>

      {/* Horizontally scrollable cards */}
      <ScrollArea className="w-full">
        <div className="flex items-start gap-2 pl-4 pr-4 py-0">
          {/* Interview cards */}
          {interviewCards.map((card) => (
            <Card
              key={card.id}
              className="flex-shrink-0 w-[282px] flex flex-col items-start py-2 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 shadow-shadow-sm rounded-none border-x-0 border-t-0"
            >
              <CardContent className="p-0 w-full flex flex-col">
                {/* Author row */}
                <div className="flex items-center gap-2 px-4 py-0 w-full">
                  {/* Avatar */}
                  <div
                    className={`relative w-8 h-8 rounded-full bg-no-repeat ${card.authorImageStyle}`}
                    style={{ backgroundImage: `url(${card.authorImage})` }}
                  />

                  {/* Author info */}
                  <div className="flex flex-col items-start justify-center gap-1 flex-1">
                    {/* Name + timestamp row */}
                    <div className="flex items-center justify-between w-full">
                      <div className="inline-flex items-center gap-0.5">
                        <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                          {card.authorName}
                        </span>
                        {card.isVerified && (
                          <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                        )}
                      </div>
                      <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                        {card.timestamp}
                      </span>
                    </div>

                    {/* Sub label */}
                    {card.isOfficialPage ? (
                      <div className="inline-flex items-start gap-1">
                        <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                          <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-300 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                            Official page
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                        {card.authorSub}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="flex items-start px-4 py-2 w-full">
                  <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
                    {card.description}
                  </p>
                </div>

                {/* Cover image */}
                <div
                  className="h-[280px] w-full bg-cover bg-center"
                  style={{ background: `${card.coverImage} 50% 50% / cover` }}
                />

                {/* Engagement stats */}
                <div className="flex items-center gap-3 px-4 py-1 w-full">
                  {/* Likes */}
                  <div className="inline-flex items-center gap-1">
                    <TrophyIcon className="w-5 h-5 text-neutral-600" />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {card.likes}
                    </span>
                  </div>

                  {/* Comments */}
                  <div className="flex items-center gap-1 w-[47px]">
                    <MessageCircleIcon className="w-5 h-5 text-neutral-600" />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {card.comments}
                    </span>
                  </div>

                  {/* Shares */}
                  <div className="flex items-center gap-1 w-[47px]">
                    <SendIcon className="w-5 h-5 text-neutral-600" />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {card.shares}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* View trending topics card */}
          <Card className="flex-shrink-0 w-[194px] flex flex-col items-start justify-between p-4 self-stretch bg-white dark:bg-neutral-950 rounded-lg border border-solid border-neutral-200 dark:border-neutral-800 shadow-shadow-sm">
            <CardContent className="p-0 w-full h-full flex flex-col justify-between">
              <div className="flex flex-col items-start gap-2">
                <div className="w-24 h-24 flex items-center justify-center">
                  <LineChartIcon className="w-16 h-16 text-red-600" />
                </div>
              </div>
              <div className="min-h-8 gap-1.5 px-3 py-[5.5px] self-stretch w-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center rounded-lg mt-4">
                <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-900 dark:text-neutral-200 text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                  View trending topics
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      {/* See all interviews button */}
      <div className="flex flex-col items-center justify-center gap-1 px-4 py-2 self-stretch w-full">
        <Button
          variant="outline"
          className="h-[38px] w-full gap-2 px-4 bg-[#ffffff1a] border border-solid border-neutral-300 dark:border-neutral-700 shadow-shadow-sm rounded-lg font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]"
        >
          See all interviews
        </Button>
      </div>
    </section>
  );
};
