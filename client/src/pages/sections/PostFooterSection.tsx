import {
  CheckCircleIcon,
  MessageCircleIcon,
  SendIcon,
  TrophyIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { ProfileLink } from "@/components/ProfileLink";

// Action stats data
const actionStats = [
  { icon: TrophyIcon, count: "5.2M" },
  { icon: MessageCircleIcon, count: "185" },
  { icon: SendIcon, count: "5.2K" },
];

export const PostFooterSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start self-stretch w-full bg-white">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white border-b border-solid border-neutral-200">
        {/* Author header */}
        <div className="self-stretch w-full flex flex-col items-start">
          <div className="flex flex-col items-start self-stretch w-full">
            <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
              {/* Avatar */}
              <ProfileLink profileId="seth-jarvis">
                <Avatar className="w-8 h-8 rounded-full shrink-0">
                  <AvatarImage
                    src="/figmaAssets/image-28.png"
                    alt="Seth Jarvis"
                    className="object-cover"
                  />
                  <AvatarFallback className="text-xs">SJ</AvatarFallback>
                </Avatar>
              </ProfileLink>

              {/* Author info */}
              <div className="flex flex-col items-start justify-center gap-1 flex-1">
                {/* Name row */}
                <div className="flex items-center justify-between self-stretch w-full">
                  {/* Name + verification */}
                  <ProfileLink profileId="seth-jarvis">
                    <div className="inline-flex items-center gap-0.5">
                      <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                        Seth Jarvis
                      </span>
                      <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                    </div>
                  </ProfileLink>

                  {/* Timestamp */}
                  <div className="inline-flex items-center justify-center gap-1">
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      1hr
                    </span>
                  </div>
                </div>

                {/* Team name */}
                <div className="flex items-center gap-2.5 self-stretch w-full">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    Carolina Hurricanes
                  </span>
                </div>

                {/* Athlete badge */}
                <div className="inline-flex items-start gap-1">
                  <div className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg">
                    <TrophyIcon className="w-3 h-3 text-neutral-600" />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      Athlete
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Post text */}
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              Thank you to all of the fans! Especially, my mini Jarvis
            </p>
          </div>
        </div>

        {/* Post image */}
        <div
          className="h-[210.84px] self-stretch w-full"
          style={{
            background:
              "url(../figmaAssets/-imageurl-21.png) 50% 50% / cover, linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 100%)",
          }}
        />

        {/* Action bar */}
        <div className="flex items-center gap-3 px-4 py-1">
          {actionStats.map(({ icon: Icon, count }, index) => (
            <div key={index} className="inline-flex items-center gap-1">
              <div className="w-6 h-6 flex items-center justify-center">
                <Icon className="w-4 h-4 text-neutral-600" />
              </div>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
