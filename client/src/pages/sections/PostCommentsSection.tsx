import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ProfileLink } from "@/components/ProfileLink";

// Action bar data
const actionItems = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const PostCommentsSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start self-stretch w-full bg-white">
      <Card className="flex flex-col items-start self-stretch w-full bg-white border-0 border-b border-neutral-200 shadow-shadow-sm rounded-none">
        <CardContent className="flex flex-col items-start self-stretch w-full p-0">
          {/* Author header */}
          <div className="flex items-center gap-2 px-4 py-2 self-stretch w-full">
            {/* Avatar */}
            <ProfileLink profileId="aiden-garcia">
              <div
                className="w-8 h-8 rounded-full bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: "url(/figmaAssets/image-33.png)" }}
              />
            </ProfileLink>

            {/* Author info */}
            <div className="flex flex-col items-start justify-center gap-1 flex-1">
              {/* Name and timestamp row */}
              <div className="flex items-center justify-between self-stretch w-full">
                <ProfileLink profileId="aiden-garcia">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] whitespace-nowrap">
                    Aiden Garcia
                  </span>
                </ProfileLink>
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                  14hrs
                </span>
              </div>

              {/* Team name row */}
              <div className="flex items-center self-stretch w-full">
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                  Caniacs Nation
                </span>
              </div>

              {/* MVP badge row */}
              <div className="flex items-start gap-1">
                <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg">
                  <TrophyIcon
                    className="w-2 h-2 text-neutral-600"
                    strokeWidth={2}
                  />
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                    MVP
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Post text */}
          <div className="flex items-start px-4 py-2 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              Bussi is not the only one horsing around.
            </p>
          </div>

          {/* Post image */}
          <div
            className="h-[375px] self-stretch w-full bg-cover bg-center"
            style={{ backgroundImage: "url(../figmaAssets/-imageurl-23.png)" }}
          />

          {/* Action bar */}
          <div className="flex items-center gap-3 px-4 py-1 self-stretch w-full">
            {actionItems.map(({ icon: Icon, count }, index) => (
              <div key={index} className="inline-flex items-center gap-1">
                <div className="w-6 h-6 flex items-center justify-center">
                  <Icon
                    className="w-4 h-4 text-neutral-600"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
