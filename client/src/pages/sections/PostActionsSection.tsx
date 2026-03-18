import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { ProfileLink } from "@/components/ProfileLink";

// Action button data for the post interactions
const postActions = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const PostActionsSection = (): JSX.Element => {
  return (
    <article className="flex flex-col items-start w-full bg-white border-b border-solid border-neutral-200">
      {/* Post Header: Avatar + Name + Timestamp + Community */}
      <div className="flex flex-col items-start w-full">
        <div className="flex flex-col items-start w-full">
          <div className="flex items-center gap-2 px-4 py-0 w-full">
            {/* User avatar */}
            <ProfileLink profileId="ryan-walker">
              <Avatar className="w-8 h-8 shrink-0">
                <AvatarImage
                  src="/figmaAssets/image-22.png"
                  alt="Ryan Walker avatar"
                  className="object-cover"
                />
                <AvatarFallback>RW</AvatarFallback>
              </Avatar>
            </ProfileLink>

            {/* Name, timestamp, community */}
            <div className="flex flex-col items-start justify-center gap-1 flex-1">
              {/* Name + timestamp row */}
              <div className="flex items-center justify-between w-full">
                <ProfileLink profileId="ryan-walker">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                    Ryan Walker
                  </span>
                </ProfileLink>
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                  1hr
                </span>
              </div>

              {/* Community name */}
              <div className="flex items-center gap-2.5 w-full">
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                  NCSU Wolfpack
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Post text content */}
      <div className="flex flex-col items-start gap-0.5 px-0 py-2 w-full">
        <div className="flex items-start px-4 py-0 w-full">
          <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
            Way to go, Wolfpack! Let&apos;s make it happen!
          </p>
        </div>
      </div>

      {/* Post image */}
      <div
        className="h-[375px] w-full"
        style={{
          background: "url(..//figmaAssets/-imageurl-15.png) 50% 50% / cover",
        }}
        role="img"
        aria-label="Post image"
      />

      {/* Action buttons: trophy, comment, share */}
      <div className="flex items-center gap-3 px-4 py-1">
        {postActions.map(({ icon: Icon, count }, index) => (
          <button
            key={index}
            className="inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
            type="button"
          >
            <span className="w-6 h-6 flex items-center justify-center">
              <Icon className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
            </span>
            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
              {count}
            </span>
          </button>
        ))}
      </div>
    </article>
  );
};
