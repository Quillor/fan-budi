import {
  CalendarIcon,
  CheckCircleIcon,
  MessageCircleIcon,
  SendIcon,
  TrophyIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Interaction stats data
const interactionStats = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const UserInfoSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start self-stretch w-full bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-start gap-2 px-0 py-2 self-stretch w-full bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800">
        {/* User header row */}
        <div className="self-stretch w-full flex flex-col items-start">
          <div className="flex flex-col items-start self-stretch w-full">
            <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
              {/* Avatar */}
              <div className="w-8 h-8 rounded-full bg-[url(/figmaAssets/image-20.png)] bg-cover bg-center flex-shrink-0" />

              {/* Name + meta */}
              <div className="flex flex-col items-start justify-center gap-1 flex-1">
                {/* Top row: name + timestamp */}
                <div className="flex items-center justify-between self-stretch w-full">
                  <div className="inline-flex items-center gap-0.5">
                    <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                      Carolina Hurricanes
                    </span>
                    <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                  </div>

                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    1hr
                  </span>
                </div>

                {/* Official page badge */}
                <div className="inline-flex items-start gap-1">
                  <Badge
                    variant="secondary"
                    className="px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-300 font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap"
                  >
                    Official page
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Event card content */}
        <div className="flex flex-col gap-2 pt-0 pb-2 px-0 self-stretch w-full">
          {/* Event image */}
          <img
            className="self-stretch w-full h-[160.71px] object-cover"
            alt="Image"
            src="/figmaAssets/image-2-1.png"
          />

          {/* Event details */}
          <div className="flex flex-col items-center justify-center gap-1 px-4 py-0 w-full self-stretch">
            <div className="flex flex-col items-start gap-1 self-stretch w-full">
              {/* Event title */}
              <p className="self-stretch font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
                Puck throw with Stormy
              </p>

              {/* Date row */}
              <div className="flex self-stretch w-full items-center">
                <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                  <CalendarIcon className="w-3 h-3 text-neutral-600" />
                </div>
                <div className="inline-flex gap-0.5 items-center">
                  <span className="font-paragraph-small-regular font-[number:var(--paragraph-small-regular-font-weight)] text-neutral-900 dark:text-neutral-300 text-[length:var(--paragraph-small-regular-font-size)] tracking-[var(--paragraph-small-regular-letter-spacing)] leading-[var(--paragraph-small-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-regular-font-style)]">
                    DEC 1&nbsp;&nbsp; 7PM
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="flex items-start px-0 py-1 self-stretch w-full">
                <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
                  Toss the puck with stormy. Winner gets season passes to the
                  Carolina Hurricanes.
                </p>
              </div>
            </div>

            {/* Sign up button */}
            <div className="flex items-start self-stretch w-full">
              <Button
                variant="outline"
                className="h-auto flex-1 rounded-lg min-h-9 px-4 py-[7.5px] bg-[#ffffff1a] dark:bg-neutral-800/40 border border-solid border-neutral-300 dark:border-neutral-700 shadow-shadow-sm font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] whitespace-nowrap"
              >
                Sign up
              </Button>
            </div>
          </div>
        </div>

        {/* Interaction stats row */}
        <div className="flex items-center gap-3 px-4 py-1 self-stretch w-full">
          {interactionStats.map(({ icon: Icon, count }, index) => (
            <div key={index} className="inline-flex items-center gap-1">
              <div className="w-6 h-6 flex items-center justify-center">
                <Icon className="w-4 h-4 text-neutral-600" />
              </div>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
