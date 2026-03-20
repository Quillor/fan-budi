import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProfileLink } from "@/components/ProfileLink";

const feedActions = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const MainFeedSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-start px-0 py-2 relative self-stretch w-full flex-[0_0_auto] bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800">
        <div className="self-stretch w-full flex flex-col items-start relative flex-[0_0_auto]">
          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex items-center gap-2 px-4 py-0 relative self-stretch w-full flex-[0_0_auto]">
              <ProfileLink profileId="sofia-rodriguez">
                <Avatar className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <AvatarImage src="/figmaAssets/fan-sofia-rodriguez.png" alt="Sofia Rodriguez" className="object-cover" />
                  <AvatarFallback className="text-xs">SR</AvatarFallback>
                </Avatar>
              </ProfileLink>
              <div className="flex flex-col items-start justify-center gap-1 relative flex-1 grow">
                <div className="items-center justify-between flex relative self-stretch w-full flex-[0_0_auto]">
                  <ProfileLink profileId="sofia-rodriguez">
                    <div className="inline-flex items-center justify-center relative flex-[0_0_auto]">
                      <span className="mt-[-1.00px] relative w-fit font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                        Sofia Rodriguez
                      </span>
                    </div>
                  </ProfileLink>
                  <div className="inline-flex items-center justify-center gap-1 relative flex-[0_0_auto]">
                    <span className="relative w-fit mt-[-1.00px] font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      9hrs
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <span className="relative w-fit mt-[-1.00px] font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    Caniacs Nation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex items-start px-4 py-0 relative self-stretch w-full flex-[0_0_auto]">
            <p className="relative flex-1 mt-[-1.00px] font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              CHEATERS NEVER WIN!
            </p>
          </div>
        </div>
        <div
          className="h-[375px] relative self-stretch w-full bg-cover bg-center"
          style={{ backgroundImage: "url(../figmaAssets/-imageurl-3.png)", backgroundPosition: "50% 50%" }}
        />
        <div className="flex items-center gap-3 px-4 py-1 relative flex-[0_0_auto]">
          {feedActions.map(({ icon: Icon, count }, index) => (
            <div key={index} className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
              <div className="w-6 h-6 flex items-center justify-center relative">
                <Icon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" strokeWidth={1.5} />
              </div>
              <span className="relative flex items-center justify-center w-fit font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
