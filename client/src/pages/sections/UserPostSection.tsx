import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { ProfileLink } from "@/components/ProfileLink";

// Action stats data for the post footer
const postActions = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const UserPostSection = (): JSX.Element => {
  return (
    <article className="flex flex-col items-start self-stretch w-full bg-white">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white border-b border-solid border-neutral-200">
        {/* Post header: avatar + user info */}
        <header className="self-stretch w-full flex flex-col items-start">
          <div className="flex flex-col items-start self-stretch w-full">
            <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
              {/* User avatar */}
              <ProfileLink profileId="isaiah-johnson">
                <Avatar className="w-8 h-8 shrink-0">
                  <AvatarImage
                    src="/figmaAssets/image-27.png"
                    alt="Isaiah Johnson avatar"
                    className="object-cover"
                  />
                  <AvatarFallback className="text-xs">IJ</AvatarFallback>
                </Avatar>
              </ProfileLink>

              {/* User name, timestamp, and community */}
              <div className="flex flex-col items-start justify-center gap-1 flex-1">
                {/* Name + timestamp row */}
                <div className="flex items-center justify-between self-stretch w-full">
                  <ProfileLink profileId="isaiah-johnson">
                    <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                      Isaiah Johnson
                    </span>
                  </ProfileLink>
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    11hrs
                  </span>
                </div>

                {/* Community name */}
                <div className="flex items-center gap-2.5 self-stretch w-full">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    Duke Nation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Post text content */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              Let&apos;s make some noise for DUKE!!!
            </p>
          </div>
        </div>

        {/* Post image */}
        <div
          className="h-[375px] self-stretch w-full"
          style={{
            background: "url(..//figmaAssets/-imageurl-2.png) 50% 50% / cover",
          }}
          role="img"
          aria-label="Duke post image"
        />

        {/* Post action bar: trophy, comment, share */}
        <footer className="flex items-center gap-3 px-4 py-1">
          {postActions.map(({ icon: Icon, count }, index) => (
            <button
              key={index}
              className="inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
              type="button"
            >
              <span className="w-6 h-6 flex items-center justify-center">
                <Icon className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
              </span>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                {count}
              </span>
            </button>
          ))}
        </footer>
      </div>
    </article>
  );
};
