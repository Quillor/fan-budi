import { CheckCircleIcon, TrophyIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProfileLink } from "@/components/ProfileLink";

export const LiveGamePromoSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-start gap-2 px-0 py-2 bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800 shadow-shadow-sm">
      <div className="self-stretch w-full flex flex-col items-start">
        <div className="flex flex-col items-start self-stretch w-full">
          <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
            <ProfileLink profileId="jaccob-slavin">
              <div
                className="relative w-8 h-8 rounded-full bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: "url(/figmaAssets/image-4.png)" }}
                role="img"
                aria-label="Jaccob Slavin avatar"
              />
            </ProfileLink>
            <div className="flex flex-col items-start justify-center gap-1 flex-1">
              <div className="flex items-center justify-between self-stretch w-full">
                <ProfileLink profileId="jaccob-slavin">
                  <div className="inline-flex items-center gap-0.5">
                    <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] whitespace-nowrap">
                      Jaccob Slavin
                    </span>
                    <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                  </div>
                </ProfileLink>
                <div className="inline-flex items-center justify-center gap-1">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                    1hr
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 self-stretch w-full">
                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap">
                  Carolina Hurricanes
                </span>
              </div>
              <div className="inline-flex items-start gap-1">
                <Badge
                  variant="secondary"
                  className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-300 font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap hover:bg-neutral-100 dark:hover:bg-neutral-700"
                >
                  <TrophyIcon className="w-3 h-3 text-neutral-600 dark:text-neutral-400" />
                  Athlete
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 pt-0 pb-2 px-0 self-stretch w-full">
        <div
          className="self-stretch w-full h-[120px] bg-cover bg-center"
          style={{ backgroundImage: "url(/figmaAssets/image-3-1.png)" }}
          role="img"
          aria-label="Live game promo banner"
        />
        <div className="flex flex-col items-center justify-center px-4 py-0 self-stretch w-full">
          <div className="flex flex-col items-start gap-2 pt-0 pb-2 px-0 self-stretch w-full">
            <p className="self-stretch font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
              Suggested profile to follow
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
