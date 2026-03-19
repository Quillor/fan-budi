import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

// Action buttons data
const actionButtons = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const PostTextSection = (): JSX.Element => {
  return (
    <article className="flex flex-col items-start self-stretch w-full bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800">
        {/* Post Header */}
        <header className="self-stretch w-full flex flex-col items-start">
          <div className="flex flex-col items-start self-stretch w-full">
            <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
              {/* Avatar */}
              <Avatar className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <AvatarImage
                  src="/figmaAssets/image-9.png"
                  alt="Madison Reed avatar"
                  className="object-cover"
                />
                <AvatarFallback className="text-xs">MR</AvatarFallback>
              </Avatar>

              {/* User info */}
              <div className="flex flex-col items-start justify-center gap-1 flex-1">
                {/* Name and timestamp row */}
                <div className="flex items-center justify-between self-stretch w-full">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                    Madison Reed
                  </span>
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    10hrs
                  </span>
                </div>

                {/* Team name row */}
                <div className="flex items-center gap-2.5 self-stretch w-full">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    NCSU Wolfpack
                  </span>
                </div>

                {/* MVP Badge */}
                <div className="inline-flex items-start gap-1">
                  <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                    <TrophyIcon
                      className="w-2 h-2 text-neutral-600"
                      strokeWidth={2}
                    />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-300 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      MVP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Post Text Content */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              NC State takes down No. 8 Georgia Tech, 48-36, with Caden Fordham
              picking off the final pass of the game.Wolfpack fans immediately
              rush the field. First win over a Top-10 opponent since beating No.
              9 Clemson in 2021.
            </p>
          </div>
        </div>

        {/* Post Image */}
        <div
          className="h-[375px] self-stretch w-full"
          style={{
            background: "url(../figmaAssets/-imageurl-4.png) 50% 50% / cover",
          }}
          role="img"
          aria-label="Post image"
        />

        {/* Action Buttons */}
        <div className="flex items-center gap-3 px-4 py-1">
          {actionButtons.map(({ icon: Icon, count }, index) => (
            <button
              key={index}
              className="inline-flex items-center gap-1 cursor-pointer"
              aria-label={`Action ${count}`}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <Icon
                  className="w-[18px] h-[18px] text-neutral-600"
                  strokeWidth={1.5}
                />
              </div>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};
