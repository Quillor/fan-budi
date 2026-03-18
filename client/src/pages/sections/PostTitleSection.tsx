import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";

// Post content paragraphs data
const postParagraphs = [
  "IT'S GAME DAY 😤🌪",
  "The Canes head north to Toronto for a 7pm showdown, looking to cap a back-to-back with win #4 in a row. Momentum is rolling.",
  "With Pyotr Kochetkov getting the start vs Buffalo, it'll be Bussi or Andersen between the pipes tonight. Either way — vibes: confident.",
];

// Action bar data
const actionItems = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const PostTitleSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start self-stretch w-full bg-white">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white border-b border-solid border-neutral-200">
        {/* Author header */}
        <div className="self-stretch w-full flex flex-col items-start">
          <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full bg-cover bg-center flex-shrink-0"
              style={{ backgroundImage: "url(/figmaAssets/image-33.png)" }}
            />

            {/* Author info */}
            <div className="flex flex-col items-start justify-center gap-1 flex-1">
              {/* Name + timestamp row */}
              <div className="flex items-center justify-between self-stretch w-full">
                <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] whitespace-nowrap">
                  Aiden Garcia
                </span>
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                  14hrs
                </span>
              </div>

              {/* Community name */}
              <div className="flex items-center gap-2.5 self-stretch w-full">
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                  Caniacs Nation
                </span>
              </div>

              {/* MVP Badge */}
              <div className="inline-flex items-start gap-1">
                <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg">
                  <TrophyIcon
                    className="w-3 h-3 text-neutral-600"
                    strokeWidth={2}
                  />
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                    MVP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Post text content */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <div className="flex flex-col items-start gap-4">
              {postParagraphs.map((text, index) => (
                <p
                  key={index}
                  className="font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]"
                >
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Cover image */}
        <div
          className="h-[375px] self-stretch w-full"
          style={{
            background: "url(../figmaAssets/-imageurl-19.png) 50% 50% / cover",
          }}
        />

        {/* Action bar */}
        <div className="flex items-center gap-3 px-4 py-1">
          {actionItems.map(({ icon: Icon, count }, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-1 cursor-pointer"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <Icon
                  className="w-[18px] h-[18px] text-neutral-600"
                  strokeWidth={1.5}
                />
              </div>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
