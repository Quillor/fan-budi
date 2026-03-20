import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

// Action bar data
const actionItems = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const PostContentSection = (): JSX.Element => {
  return (
    <article className="flex flex-col items-start self-stretch w-full bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800">
        {/* Post header: avatar + name + timestamp + group */}
        <header className="self-stretch w-full flex flex-col items-start">
          <div className="flex flex-col items-start self-stretch w-full">
            <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
              {/* Avatar */}
              <Avatar className="w-8 h-8 shrink-0">
                <AvatarImage
                  src="/figmaAssets/fan-nicole-chen.png"
                  alt="Nicole Chen avatar"
                  className="object-cover"
                />
                <AvatarFallback className="text-xs">NC</AvatarFallback>
              </Avatar>

              {/* Name + timestamp + group */}
              <div className="flex flex-col items-start justify-center gap-1 flex-1">
                {/* Name row */}
                <div className="flex items-center justify-between self-stretch w-full">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] whitespace-nowrap">
                    Nicole Chen
                  </span>
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                    12hrs
                  </span>
                </div>

                {/* Group row */}
                <div className="flex items-center gap-2.5 self-stretch w-full">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                    NCSU Wolfpack
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Post body text */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              Love the pregame atmosphere here at UNC v NC State with my
              FanBudis! Dave Doeren certainly has his team, and this crowd,
              hyped up to beat the &quot;Baby Blue.&quot; Wolfpack off to a good
              start with the Wesley Grimes TD. North Carolina goes 3-and-out on
              following drive.
            </p>
          </div>
        </div>

        {/* Post image */}
        <div
          className="h-[375px] self-stretch w-full"
          style={{
            background: "url(../figmaAssets/-imageurl-1.png) 50% 50% / cover",
          }}
          role="img"
          aria-label="Post image"
        />

        {/* Action bar */}
        <div className="flex items-center gap-3 px-4 py-1">
          {actionItems.map(({ icon: Icon, count }, index) => (
            <button
              key={index}
              className="inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
              type="button"
              aria-label={`Action ${count}`}
            >
              <span className="w-6 h-6 flex items-center justify-center">
                <Icon className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
              </span>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};
