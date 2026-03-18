import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";

/* Action button data for the post interactions row */
const postActions = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const PostTimestampSection = (): JSX.Element => {
  return (
    <article className="flex flex-col items-start self-stretch w-full bg-white">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white border-b border-solid border-neutral-200">
        {/* Post header: avatar, name, timestamp, community, badge */}
        <header className="self-stretch w-full flex flex-col items-start">
          <div className="flex flex-col items-start self-stretch w-full">
            <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
              {/* Avatar */}
              <div
                className="w-8 h-8 rounded-full bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: "url(/figmaAssets/image-24.png)" }}
                role="img"
                aria-label="Noah Williams avatar"
              />

              {/* User info */}
              <div className="flex flex-col items-start justify-center gap-1 flex-1">
                {/* Name and timestamp row */}
                <div className="flex items-center justify-between self-stretch w-full">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] whitespace-nowrap">
                    Noah Williams
                  </span>
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                    6hrs
                  </span>
                </div>

                {/* Community name */}
                <div className="flex items-center gap-2.5 self-stretch w-full">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                    Caniacs Nation
                  </span>
                </div>

                {/* Top Fan badge */}
                <div className="inline-flex items-start gap-1">
                  <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg">
                    <TrophyIcon
                      className="w-3 h-3 text-neutral-600"
                      strokeWidth={1.5}
                    />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                      Top Fan
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Post text content */}
        <section className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <div className="flex flex-col items-start gap-4">
              <p className="font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
                Alexander Nikishin is on pace for a +69.
              </p>
              <p className="font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
                Nice. 😏The Canes rookie is already 2nd in the NHL in plus/minus
                and casually projecting to: 13 goals, 32 assists, 113 blocks and
                239 hits. That&apos;s not a stat line — that&apos;s a warning
                label. 🌪💥
              </p>
            </div>
          </div>
        </section>

        {/* Post media image */}
        <div
          className="h-[375px] self-stretch w-full"
          style={{
            background: "url(..//figmaAssets/-imageurl-17.png) 50% 50% / cover",
          }}
          role="img"
          aria-label="Post media"
        />

        {/* Post action buttons: trophy, comment, share */}
        <footer className="flex items-center gap-3 px-4 py-1">
          {postActions.map(({ icon: Icon, count }, index) => (
            <button
              key={index}
              className="inline-flex items-center gap-1 cursor-pointer"
              type="button"
            >
              <Icon className="w-6 h-6 text-neutral-600" strokeWidth={1.5} />
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                {count}
              </span>
            </button>
          ))}
        </footer>
      </div>
    </article>
  );
};
