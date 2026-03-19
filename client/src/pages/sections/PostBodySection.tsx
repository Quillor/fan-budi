import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import { ProfileLink } from "@/components/ProfileLink";

// Action bar data
const actionItems = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

// Live game info items
const liveInfoItems = [
  { text: "LIVE", className: "text-red-600" },
  { text: "NOV 31", className: "text-neutral-950 dark:text-white" },
  { text: "·", className: "text-neutral-500" },
  { text: "7PM", className: "text-neutral-950 dark:text-white" },
  { text: "·", className: "text-neutral-500" },
  { text: "@", className: "text-neutral-950 dark:text-white" },
  { text: "CANES", className: "text-neutral-950 dark:text-white" },
];

export const PostBodySection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start self-stretch w-full bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800">
        {/* Author header */}
        <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
          {/* Avatar */}
          <ProfileLink profileId="fanbudi-media">
            <div
              className="w-8 h-8 rounded-full bg-cover bg-center flex-shrink-0"
              style={{ backgroundImage: "url(/figmaAssets/image.png)" }}
            />
          </ProfileLink>

          {/* Author info */}
          <div className="flex flex-col items-start justify-center gap-1 flex-1">
            {/* Name row */}
            <div className="flex items-center justify-between self-stretch w-full">
              <ProfileLink profileId="fanbudi-media">
                <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] whitespace-nowrap">
                  FanBudi Media
                </span>
              </ProfileLink>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                1hr
              </span>
            </div>

            {/* Handle row */}
            <div className="flex items-center gap-2.5 self-stretch w-full">
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                FanBudi
              </span>
            </div>
          </div>
        </div>

        {/* Post text */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              Flames @ Canes game happening now! Co-hosted by Canes alumni
              Justin Williams and Flames alumni Jarome Iginla. Join the
              conversation!
            </p>
          </div>
        </div>

        {/* Live game card */}
        <div className="flex flex-col h-[280px] items-center justify-end gap-2 p-2 self-stretch w-full rounded-xl overflow-hidden">
          {/* Game image with overlay */}
          <div
            className="flex flex-col items-center justify-end flex-1 self-stretch w-full rounded-[5.6px] overflow-hidden"
            style={{
              background:
                "url(/figmaAssets/live-game-template.png) 50% 50% / cover",
            }}
          >
            {/* Bottom gradient overlay with score/names */}
            <div className="flex flex-col h-[49.28px] items-center gap-2.5 relative self-stretch w-full bg-[linear-gradient(0deg,rgba(0,0,0,1)_23%,rgba(0,0,0,0)_100%)]">
              {/* Team logos bar */}
              <img
                className="absolute top-[11px] left-0 w-full h-[38px] object-cover"
                alt="Group"
                src="/figmaAssets/group-3.png"
              />

              {/* Team avatar icons centered */}
              <div className="flex w-[116px] items-center justify-between absolute left-[calc(50.00%_-_57px)] bottom-[5px] rotate-180">
                <div className="flex w-[23.18px] h-[23.18px] items-center gap-[6.82px] relative mb-[-2.04px] ml-[-0.68px] rounded-[68.17px] border-[0.68px] border-solid border-neutral-200 dark:border-neutral-700 rotate-180">
                  <div className="relative w-[21.81px] h-[21.81px]">
                    <div className="w-full h-full flex">
                      <img
                        className="flex-1 w-[21.81px] -rotate-180 object-cover"
                        alt="Image"
                        src="/figmaAssets/image-31.png"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex w-[23.18px] h-[23.18px] items-center gap-[6.82px] relative mb-[-2.04px] mr-[-0.68px] rounded-[68.17px] border-[0.68px] border-solid border-neutral-200 dark:border-neutral-700 rotate-180">
                  <div className="relative w-[21.81px] h-[21.81px]">
                    <div className="w-full h-full flex">
                      <img
                        className="flex-1 w-[21.81px] -rotate-180 object-cover"
                        alt="Image"
                        src="/figmaAssets/image-2.png"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Commentator names */}
              <div className="flex h-[19px] items-center justify-between px-1 py-0 relative self-stretch w-full rotate-180">
                <div className="relative flex-1 mt-[-5.32px] mb-[-4.68px] rotate-180 [text-shadow:0px_0px_6.34px_#000000e6] [font-family:'Sofia_Sans_Extra_Condensed',Helvetica] font-semibold text-neutral-50 text-2xl text-right tracking-[-0.48px] leading-[28.8px]">
                  Justin Williams
                </div>
                <div className="relative flex-1 mt-[-5.32px] mb-[-4.68px] rotate-180 [text-shadow:0px_0px_6.34px_#000000e6] [font-family:'Sofia_Sans_Extra_Condensed',Helvetica] font-semibold text-neutral-50 text-2xl tracking-[-0.48px] leading-[28.8px]">
                  Jarome Iginla
                </div>
              </div>

              {/* Score */}
              <div className="flex w-[39px] items-center justify-between absolute left-[calc(50.00%_-_19px)] bottom-0.5 rotate-180">
                <div className="relative w-[140px] mt-[-0.47px] mr-[-101.27px] rotate-180 [text-shadow:0px_0px_9.33px_#000000e6] [font-family:'Sofia_Sans_Extra_Condensed',Helvetica] font-semibold text-neutral-50 text-[23.3px] text-right tracking-[-0.47px] leading-[28.0px]">
                  1
                </div>
                <div className="relative w-[92.17px] mt-[-0.47px] ml-[-246.43px] rotate-180 [text-shadow:0px_0px_9.33px_#000000e6] [font-family:'Sofia_Sans_Extra_Condensed',Helvetica] font-semibold text-neutral-50 text-[23.3px] tracking-[-0.47px] leading-[28.0px]">
                  1
                </div>
              </div>
            </div>
          </div>

          {/* Live info row */}
          <div className="flex items-center gap-1 self-stretch w-full">
            {liveInfoItems.map((item, index) => (
              <span
                key={index}
                className={`font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)] whitespace-nowrap ${item.className}`}
              >
                {item.text}
              </span>
            ))}
          </div>
        </div>

        {/* Action bar */}
        <div className="flex items-center gap-3 px-4 py-1">
          {actionItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-center gap-1">
                <div className="w-6 h-6 flex items-center justify-center">
                  <Icon
                    className="w-4 h-4 text-neutral-600"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                  {item.count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
