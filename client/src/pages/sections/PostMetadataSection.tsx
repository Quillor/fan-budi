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

// Game info metadata
const gameMetaItems = [
  { text: "DEC 6", muted: false },
  { text: "·", muted: true },
  { text: "7PM", muted: false },
  { text: "·", muted: true },
  { text: "@", muted: false },
  { text: "PENGUINS", muted: false },
];

export const PostMetadataSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-start px-0 py-2 relative self-stretch w-full bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800">
        {/* Author header */}
        <div className="self-stretch w-full flex flex-col items-start relative flex-[0_0_auto]">
          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex items-center gap-2 px-4 py-0 relative self-stretch w-full flex-[0_0_auto]">
              {/* Avatar */}
              <Avatar className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <AvatarImage
                  src="/figmaAssets/image-30.png"
                  alt="FanBudi Media"
                  className="object-cover"
                />
                <AvatarFallback>FB</AvatarFallback>
              </Avatar>

              {/* Author info */}
              <div className="flex flex-col items-start justify-center gap-1 relative flex-1 grow">
                <div className="items-center justify-between flex relative self-stretch w-full flex-[0_0_auto]">
                  <div className="inline-flex items-center justify-center relative flex-[0_0_auto]">
                    <span className="mt-[-1.00px] text-center relative w-fit font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                      FanBudi Media
                    </span>
                  </div>

                  <div className="inline-flex items-center justify-center gap-1 relative flex-[0_0_auto]">
                    <span className="text-center relative w-fit mt-[-1.00px] font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      1hr
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <span className="relative w-fit mt-[-1.00px] font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    FanBudi
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Post description */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex items-start px-4 py-0 relative self-stretch w-full flex-[0_0_auto]">
            <p className="relative flex-1 mt-[-1.00px] font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              Penguins @ Canes game tonight! Co-hosted by Canes alumni Justin
              Williams and Pens alumni Kevin Stevens. Join the conversation!
            </p>
          </div>
        </div>

        {/* Game card with commentators */}
        <div className="flex flex-col items-start gap-2 pt-2 pb-3 px-2 flex-1 grow rounded-xl overflow-hidden border border-solid border-neutral-200 dark:border-neutral-700 relative self-stretch w-full">
          <div className="flex items-end justify-center gap-[7px] relative flex-1 self-stretch w-full grow">
            {/* Left card - Justin Williams / Hurricanes */}
            <div className="flex flex-col items-start relative flex-1 self-stretch grow">
              <div className="flex flex-col items-start justify-end relative flex-1 self-stretch w-full grow rounded-lg overflow-hidden [background:url(../figmaAssets/commentator-card.png)_50%_50%_/_cover]">
                {/* Commentator name overlay */}
                <div className="flex flex-col w-[120px] items-start pl-4 pr-1 py-0 relative flex-[0_0_auto] z-[3]">
                  <span className="relative w-[120px] mt-[-1.00px] mr-[-20.00px] [text-shadow:0px_0px_8px_#000000e6] font-heading-4 font-[number:var(--heading-4-font-weight)] text-neutral-50 text-[length:var(--heading-4-font-size)] tracking-[var(--heading-4-letter-spacing)] leading-[var(--heading-4-line-height)] [font-style:var(--heading-4-font-style)]">
                    Justin Williams
                  </span>
                  <span className="relative w-[120px] mr-[-20.00px] font-paragraph-mini-bold font-[number:var(--paragraph-mini-bold-font-weight)] text-[#00000080] text-[length:var(--paragraph-mini-bold-font-size)] tracking-[var(--paragraph-mini-bold-letter-spacing)] leading-[var(--paragraph-mini-bold-line-height)] [font-style:var(--paragraph-mini-bold-font-style)]">
                    COMMENTATOR
                  </span>
                </div>

                {/* Red gradient overlay */}
                <div className="bg-[linear-gradient(180deg,rgba(255,7,7,0)_0%,rgba(255,7,7,1)_54%)] absolute w-[101.02%] left-0 bottom-[86px] h-[33px] z-[2]" />

                {/* Team info bar - Hurricanes */}
                <div className="flex flex-col h-[91px] items-start relative self-stretch w-full -mt-0.5 z-[1]">
                  <div className="gap-2 px-3 py-2 bg-[#ff0707] rounded-[0px_0px_4px_4px] flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-start justify-between relative self-stretch w-full flex-[0_0_auto]">
                      <div className="inline-flex items-center gap-2.5 relative flex-[0_0_auto] mt-[-1.00px] ml-[-1.00px] rounded-[100px] border border-solid border-neutral-200 dark:border-neutral-600">
                        <div className="bg-[url(/figmaAssets/image-31.png)] relative w-8 h-8 bg-cover bg-[50%_50%]" />
                      </div>
                      <span className="relative w-fit mt-[-1.00px] [font-family:'Sofia_Sans_Extra_Condensed',Helvetica] font-bold text-transparent text-4xl tracking-[-0.72px] leading-[43.2px] whitespace-nowrap">
                        1
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                      <span className="relative w-[83px] mt-[-1.00px] font-heading-4 font-[number:var(--heading-4-font-weight)] text-black text-[length:var(--heading-4-font-size)] tracking-[var(--heading-4-letter-spacing)] leading-[var(--heading-4-line-height)] [font-style:var(--heading-4-font-style)]">
                        HURRICANES
                      </span>
                    </div>
                  </div>
                </div>

                {/* Background placeholder */}
                <div className="absolute w-full h-full top-0 left-0 z-0 bg-[#d9d9d9]" />
              </div>
            </div>

            {/* Right card - Kevin Stevens / Penguins */}
            <div className="justify-end rounded-lg flex flex-col items-start relative flex-1 self-stretch grow">
              <div className="flex flex-col items-start justify-end relative flex-1 self-stretch w-full grow rounded-lg overflow-hidden [background:url(../figmaAssets/commentator-card-1.png)_50%_50%_/_cover]">
                {/* Commentator name overlay */}
                <div className="flex flex-col w-[120px] items-start pl-4 pr-1 py-0 relative flex-[0_0_auto] z-[3]">
                  <span className="relative w-[120px] mt-[-1.00px] mr-[-20.00px] [text-shadow:0px_0px_8px_#000000e6] font-heading-4 font-[number:var(--heading-4-font-weight)] text-neutral-50 text-[length:var(--heading-4-font-size)] tracking-[var(--heading-4-letter-spacing)] leading-[var(--heading-4-line-height)] [font-style:var(--heading-4-font-style)]">
                    Kevin Stevens
                  </span>
                  <span className="relative w-[120px] mr-[-20.00px] font-paragraph-mini-bold font-[number:var(--paragraph-mini-bold-font-weight)] text-[#ffffffcc] text-[length:var(--paragraph-mini-bold-font-size)] tracking-[var(--paragraph-mini-bold-letter-spacing)] leading-[var(--paragraph-mini-bold-line-height)] [font-style:var(--paragraph-mini-bold-font-style)]">
                    COMMENTATOR
                  </span>
                </div>

                {/* Black gradient overlay */}
                <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,1)_54%)] absolute w-[101.02%] left-0 bottom-[86px] h-[33px] z-[2]" />

                {/* Team info bar - Penguins */}
                <div className="-mt-0.5 z-[1] flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="gap-2 px-3 py-2 bg-black rounded flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-start justify-between relative self-stretch w-full flex-[0_0_auto]">
                      <div className="inline-flex items-center gap-2.5 relative flex-[0_0_auto] mt-[-1.00px] ml-[-1.00px] rounded-[100px] border border-solid border-neutral-200 dark:border-neutral-600">
                        <div className="bg-[url(/figmaAssets/image-32.png)] relative w-8 h-8 bg-cover bg-[50%_50%]" />
                      </div>
                      <span className="relative w-fit mt-[-1.00px] [font-family:'Sofia_Sans_Extra_Condensed',Helvetica] font-bold text-transparent text-4xl tracking-[-0.72px] leading-[43.2px] whitespace-nowrap">
                        1
                      </span>
                      <span className="relative w-fit mt-[-1.00px] [font-family:'Sofia_Sans_Extra_Condensed',Helvetica] font-bold text-[#ffb400] text-4xl tracking-[-0.72px] leading-[43.2px] whitespace-nowrap">
                        1
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                      <span className="relative w-[83px] mt-[-1.00px] font-heading-4 font-[number:var(--heading-4-font-weight)] text-[#ffb400] text-[length:var(--heading-4-font-size)] tracking-[var(--heading-4-letter-spacing)] leading-[var(--heading-4-line-height)] [font-style:var(--heading-4-font-style)]">
                        PENGUINS
                      </span>
                    </div>
                  </div>
                </div>

                {/* Background placeholder */}
                <div className="absolute w-full h-full top-0 left-0 z-0 bg-[#d9d9d9]" />
              </div>
            </div>
          </div>

          {/* Game date/time metadata */}
          <div className="flex items-center gap-1 px-2 py-0 relative self-stretch w-full flex-[0_0_auto]">
            {gameMetaItems.map((item, index) => (
              <span
                key={index}
                className={`relative w-fit mt-[-1.00px] font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-bold-font-style)] ${
                  item.muted ? "text-neutral-500" : "text-neutral-950 dark:text-white"
                }`}
              >
                {item.text}
              </span>
            ))}
          </div>
        </div>

        {/* Action bar */}
        <div className="flex items-start gap-3 px-4 py-1 relative flex-[0_0_auto]">
          {actionItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="inline-flex items-center gap-1 relative flex-[0_0_auto]"
              >
                <div className="w-6 h-6 flex flex-col items-center justify-center relative">
                  <Icon
                    className="w-4 h-4 text-neutral-600 dark:text-neutral-400"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="relative flex items-center justify-center w-fit font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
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
