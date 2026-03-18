import {
  CalendarIcon,
  CheckCircleIcon,
  MapPinIcon,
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

// Date/time info parts
const dateTimeParts = ["8PM", "·", "TUES", "·", "DEC 11"];

export const PostMediaSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start w-full bg-white">
      <div className="flex flex-col items-start gap-2 px-0 py-2 w-full bg-white border-t border-b border-solid border-neutral-200">
        {/* Post Header */}
        <div className="flex flex-col items-start w-full">
          <div className="flex items-center gap-2 px-4 py-0 w-full">
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full bg-cover bg-center flex-shrink-0"
              style={{ backgroundImage: "url(/figmaAssets/image-10.png)" }}
              role="img"
              aria-label="Carolina Ale House avatar"
            />

            {/* Name, time, sponsored */}
            <div className="flex flex-col items-start justify-center gap-1 flex-1">
              {/* Name row */}
              <div className="flex items-center justify-between w-full">
                <div className="inline-flex items-center gap-0.5">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                    Carolina Ale House
                  </span>
                  <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                </div>
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                  1hr
                </span>
              </div>

              {/* Sponsored badge */}
              <div className="inline-flex items-start gap-1">
                <Badge
                  variant="secondary"
                  className="px-1 py-0.5 bg-neutral-100 rounded-lg text-neutral-900 font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap"
                >
                  Sponsored
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Post Content */}
        <div className="flex flex-col gap-2 pt-0 pb-2 px-0 w-full">
          {/* Event Image */}
          <img
            className="w-full h-[160.71px] object-cover"
            alt="Canes FanBudi watch party event"
            src="/figmaAssets/image-2-2.png"
          />

          {/* Event Details */}
          <div className="flex flex-col items-center justify-center gap-1 px-4 py-0 w-full">
            <div className="flex flex-col items-start gap-1 w-full">
              {/* Event Title */}
              <p className="font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-900 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] w-full [font-style:var(--paragraph-bold-font-style)]">
                Canes FanBudi watch party
              </p>

              {/* Date/Time Row */}
              <div className="flex items-center w-full gap-1">
                <CalendarIcon className="w-4 h-4 text-neutral-600 flex-shrink-0" />
                <div className="inline-flex gap-0.5 items-center">
                  {dateTimeParts.map((part, index) => (
                    <span
                      key={index}
                      className="font-paragraph-small-regular font-[number:var(--paragraph-small-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-small-regular-font-size)] tracking-[var(--paragraph-small-regular-letter-spacing)] leading-[var(--paragraph-small-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-regular-font-style)]"
                    >
                      {part}
                    </span>
                  ))}
                </div>
              </div>

              {/* Location Row */}
              <div className="flex items-center w-full">
                <MapPinIcon className="w-4 h-4 text-neutral-600 flex-shrink-0" />
                <span className="flex-1 font-paragraph-small-regular font-[number:var(--paragraph-small-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-small-regular-font-size)] tracking-[var(--paragraph-small-regular-letter-spacing)] leading-[var(--paragraph-small-regular-line-height)] [font-style:var(--paragraph-small-regular-font-style)]">
                  Carolina Ale House - WAKE FOREST
                </span>
              </div>

              {/* Description */}
              <div className="flex items-start px-0 py-1 w-full">
                <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
                  We are hosting the FanBudi watch party at Carolina Ale House
                </p>
              </div>
            </div>

            {/* Join Button */}
            <div className="flex items-start w-full">
              <Button
                variant="outline"
                className="flex-1 h-auto min-h-9 rounded-lg px-4 py-[7.5px] bg-[#ffffff1a] border border-solid border-neutral-300 shadow-shadow-sm font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] text-center tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)]"
              >
                Join
              </Button>
            </div>
          </div>
        </div>

        {/* Interaction Stats */}
        <div className="flex items-center gap-3 px-4 py-1 w-full">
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
    </section>
  );
};
