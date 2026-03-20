import { MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { clampAspectRatio } from "@/components/PostCard";

const actionButtons = [
  { icon: TrophyIcon, count: "1.2k" },
  { icon: MessageCircleIcon, count: "85" },
  { icon: SendIcon, count: "572" },
];

export const PostImageSection = (): JSX.Element => {
  return (
    <article className="flex flex-col items-start self-stretch w-full bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-start px-0 py-2 self-stretch w-full bg-white dark:bg-neutral-950 border-b border-solid border-neutral-200 dark:border-neutral-800">
        <header className="self-stretch w-full flex flex-col items-start">
          <div className="flex flex-col items-start self-stretch w-full">
            <div className="flex items-center gap-2 px-4 py-0 self-stretch w-full">
              <Avatar className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <AvatarImage src="/figmaAssets/fan-terrence-mitchell.png" alt="Terrence Mitchell avatar" className="object-cover" />
                <AvatarFallback className="text-xs">TM</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start justify-center gap-1 flex-1">
                <div className="flex items-center justify-between self-stretch w-full">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                    Terrence Mitchell
                  </span>
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    11hrs
                  </span>
                </div>
                <div className="flex items-center gap-2.5 self-stretch w-full">
                  <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                    Duke Nation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className="flex flex-col items-start gap-0.5 px-0 py-2 self-stretch w-full">
          <div className="flex items-start px-4 py-0 self-stretch w-full">
            <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 dark:text-neutral-100 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
              This past offseason, one of the best shooters in the NBA, Grayson
              Allen, was putting in that work back at Duke! <br />
              <br />
              Absolute sniper - Had 42 points last night and made 10 3&apos;s
              <br />
              HARD. WORK. IS. UNDEFEATED.
            </p>
          </div>
        </div>
        <div
          className="self-stretch w-full bg-cover bg-center"
          style={{
            backgroundImage: "url(..//figmaAssets/-imageurl-20.png)",
            aspectRatio: clampAspectRatio(1.5),
          }}
          role="img"
          aria-label="Post image"
        />
        <div className="flex items-center gap-3 px-4 py-1">
          {actionButtons.map(({ icon: Icon, count }, index) => (
            <button key={index} className="inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0" type="button">
              <span className="w-6 h-6 flex items-center justify-center">
                <Icon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" strokeWidth={1.5} />
              </span>
              <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 dark:text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] text-center tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};
