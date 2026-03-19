import {
  CheckCircleIcon,
  MessageCircleIcon,
  SendIcon,
  SparklesIcon,
  TrendingUpIcon,
  TrophyIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

// Post card data
const postCards = [
  {
    id: 1,
    avatar: "/figmaAssets/image-20.png",
    avatarBg: "bg-cover bg-[50%_50%]",
    name: "Carolina Hurricanes",
    verified: true,
    time: "1hr",
    badge: "Official page",
    badgeIcon: null,
    community: null,
    text: "Seth Jarvis has suffered an ankle injury. More to come.",
    image: "..//figmaAssets/-imageurl-5.png",
    trophy: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 2,
    avatar: "/figmaAssets/image-12.png",
    avatarBg: "bg-[100%_100%]",
    name: "FanBudi Media",
    verified: false,
    time: "1hr",
    badge: null,
    badgeIcon: null,
    community: "FanBudi",
    text: "We are learning more about Seth Javis' ankle injury.",
    image: "..//figmaAssets/-imageurl-6.png",
    trophy: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 3,
    avatar: "/figmaAssets/image-33.png",
    avatarBg: "bg-cover bg-[50%_50%]",
    name: "Aiden Garcia",
    verified: false,
    time: "14hrs",
    badge: "MVP",
    badgeIcon: true,
    community: "Caniacs Nation",
    text: "Seth Jarvis' ankle died for this season and we will not forget its sacrifice.",
    image: "..//figmaAssets/-imageurl-7.png",
    trophy: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 4,
    avatar: "/figmaAssets/image-14.png",
    avatarBg: "bg-cover bg-[50%_50%]",
    name: "Liam Johnson",
    verified: false,
    time: "4hrs",
    badge: "Top Fan",
    badgeIcon: true,
    community: "Caniacs Nation",
    text: "Jarvis on one ankle is still outworking half the league.",
    image: "..//figmaAssets/-imageurl-8.png",
    trophy: "1.2k",
    comments: "85",
    shares: "572",
  },
  {
    id: 5,
    avatar: "/figmaAssets/image-15.png",
    avatarBg: "bg-cover bg-[50%_50%]",
    name: "Ava Anderson",
    verified: false,
    time: "8hrs",
    badge: "Top Fan",
    badgeIcon: true,
    community: "Caniacs Nation",
    text: "Ya'll have 2 ankles and yet can't compare to a man with only one.",
    image: "..//figmaAssets/-imageurl-9.png",
    trophy: "1.2k",
    comments: "85",
    shares: "572",
  },
];

export const TrendingTopicsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start py-2 w-full bg-neutral-100 dark:bg-neutral-900">
      {/* Header: Title + AI Summary */}
      <div className="flex flex-col items-start px-4 py-0 w-full">
        <h3 className="font-heading-3 font-[number:var(--heading-3-font-weight)] text-neutral-950 dark:text-white text-[length:var(--heading-3-font-size)] tracking-[var(--heading-3-letter-spacing)] leading-[var(--heading-3-line-height)] whitespace-nowrap [font-style:var(--heading-3-font-style)]">
          SETH JARVIS ANKLE INJURY
        </h3>

        <div className="flex flex-col items-start gap-2 py-2 w-full">
          {/* AI Summary badge */}
          <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
            <SparklesIcon className="w-3 h-3 text-neutral-600 dark:text-neutral-400" />
            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-300 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
              AI Summary
            </span>
          </div>

          {/* AI Summary text */}
          <p className="font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-950 dark:text-neutral-200 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
            Seth Jarvis had a significant ankle scare in late October 2025 after
            blocking a shot, feared to be serious but turned out better than
            expected (&quot;dodged a bullet&quot;) and he returned to play soon
            after.
          </p>
        </div>
      </div>

      {/* Horizontally scrollable post cards */}
      <ScrollArea className="w-full">
        <div className="flex items-start gap-2 pl-4 pr-4 py-0 w-max">
          {postCards.map((post) => (
            <Card
              key={post.id}
              className="flex flex-col w-[282px] items-start px-0 py-2 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 shadow-shadow-sm rounded-none border-x-0 border-t-0"
            >
              <CardContent className="flex flex-col w-full p-0">
                {/* Author row */}
                <div className="flex items-center gap-2 px-4 py-0 w-full">
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-full bg-[url('${post.avatar}')] ${post.avatarBg} flex-shrink-0`}
                    style={{ backgroundImage: `url(${post.avatar})` }}
                  />

                  {/* Author info */}
                  <div className="flex flex-col items-start justify-center gap-1 flex-1">
                    {/* Name + time row */}
                    <div className="flex items-center justify-between w-full">
                      <div className="inline-flex items-center gap-0.5">
                        <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                          {post.name}
                        </span>
                        {post.verified && (
                          <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                        )}
                      </div>
                      <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                        {post.time}
                      </span>
                    </div>

                    {/* Community name (if any) */}
                    {post.community && (
                      <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                        {post.community}
                      </span>
                    )}

                    {/* Badge (Official page / MVP / Top Fan) */}
                    {post.badge && (
                      <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                        {post.badgeIcon && (
                          <TrophyIcon className="w-2 h-2 text-neutral-600 dark:text-neutral-400" />
                        )}
                        <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-300 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                          {post.badge}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Post text */}
                <div className="flex items-start px-4 py-2 w-full">
                  <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
                    {post.text}
                  </p>
                </div>

                {/* Post image */}
                <div
                  className="h-[280px] w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image})` }}
                />

                {/* Engagement stats */}
                <div className="flex items-center gap-3 px-4 py-1 w-full">
                  {/* TrophyIcon/likes */}
                  <div className="inline-flex items-center gap-1">
                    <TrophyIcon className="w-5 h-5 text-neutral-600" />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {post.trophy}
                    </span>
                  </div>

                  {/* Comments */}
                  <div className="inline-flex items-center gap-1">
                    <MessageCircleIcon className="w-5 h-5 text-neutral-600" />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {post.comments}
                    </span>
                  </div>

                  {/* Shares */}
                  <div className="inline-flex items-center gap-1">
                    <SendIcon className="w-5 h-5 text-neutral-600" />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {post.shares}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* View trending topics card */}
          <Card className="flex flex-col w-[194px] items-start justify-between p-4 self-stretch bg-white dark:bg-neutral-950 rounded-lg border border-solid border-neutral-200 dark:border-neutral-800 shadow-shadow-sm">
            <CardContent className="flex flex-col items-start justify-between h-full w-full p-0 gap-4">
              <div className="flex flex-col items-center justify-center w-24 h-24">
                <TrendingUpIcon className="w-16 h-16 text-red-600" />
              </div>
              <Button
                variant="ghost"
                className="h-auto min-h-8 gap-1.5 px-3 py-[5.5px] w-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg flex items-center justify-center"
              >
                <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-900 dark:text-neutral-200 text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                  View trending topics
                </span>
              </Button>
            </CardContent>
          </Card>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      {/* See all posts button */}
      <div className="flex flex-col items-center justify-center gap-1 px-4 py-2 w-full">
        <Button
          variant="outline"
          className="h-auto w-full gap-2 px-4 py-[7.5px] bg-[#ffffff1a] dark:bg-neutral-800/40 border border-solid border-neutral-300 dark:border-neutral-700 shadow-shadow-sm rounded-lg flex items-center justify-center"
        >
          <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
            See all posts about this
          </span>
        </Button>
      </div>
    </section>
  );
};
