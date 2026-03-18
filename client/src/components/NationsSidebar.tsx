import { SettingsIcon } from "lucide-react";

interface NationCardProps {
  avatar: string;
  name: string;
  subtitle: string;
  hasNotification?: boolean;
  pinned?: boolean;
}

function NationCard({ avatar, name, subtitle, hasNotification }: NationCardProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 w-full hover:bg-neutral-50 cursor-pointer transition-colors">
      <div className="relative flex-shrink-0">
        <div
          className="w-9 h-9 rounded-full bg-cover bg-center bg-neutral-200"
          style={{ backgroundImage: `url(${avatar})` }}
        />
        {hasNotification && (
          <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-600 border border-white" />
        )}
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] truncate">
          {name}
        </span>
        <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] truncate">
          {subtitle}
        </span>
      </div>
    </div>
  );
}

const pinnedNations: NationCardProps[] = [
  {
    avatar: "/figmaAssets/image-4.png",
    name: "Carolina Hurricanes",
    subtitle: "Caniacs Nation",
    hasNotification: true,
    pinned: true,
  },
];

const myNations: NationCardProps[] = [
  {
    avatar: "/figmaAssets/image-7.png",
    name: "Caniacs Nation",
    subtitle: "82.4K members · NHL",
    hasNotification: true,
  },
  {
    avatar: "/figmaAssets/image-27.png",
    name: "Duke Nation",
    subtitle: "54.1K members · NCAA",
    hasNotification: false,
  },
  {
    avatar: "/figmaAssets/image-22.png",
    name: "NCSU Wolfpack",
    subtitle: "38.7K members · NCAA",
    hasNotification: true,
  },
];

const recommendedNations: NationCardProps[] = [
  {
    avatar: "/figmaAssets/image-28.png",
    name: "Carolina Panthers",
    subtitle: "121K members · NFL",
    hasNotification: false,
  },
  {
    avatar: "/figmaAssets/image-3.png",
    name: "Charlotte Hornets",
    subtitle: "73.2K members · NBA",
    hasNotification: false,
  },
  {
    avatar: "/figmaAssets/image-33.png",
    name: "NC Courage",
    subtitle: "28.5K members · NWSL",
    hasNotification: false,
  },
  {
    avatar: "/figmaAssets/image-25.png",
    name: "Durham Bulls",
    subtitle: "14.1K members · MiLB",
    hasNotification: false,
  },
  {
    avatar: "/figmaAssets/image.png",
    name: "Winston-Salem Dash",
    subtitle: "9.3K members · MiLB",
    hasNotification: false,
  },
  {
    avatar: "/figmaAssets/image-14.png",
    name: "NC Fusion",
    subtitle: "6.8K members · USL2",
    hasNotification: false,
  },
];

export function NationsSidebar() {
  return (
    <aside className="flex flex-col h-full w-full overflow-y-auto border-r border-neutral-200 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-100">
        <span className="font-heading-4 font-[number:var(--heading-4-font-weight)] text-neutral-950 text-[length:var(--heading-4-font-size)] tracking-[var(--heading-4-letter-spacing)] leading-[var(--heading-4-line-height)] [font-style:var(--heading-4-font-style)] uppercase tracking-widest text-xs">
          Nations
        </span>
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors">
          <SettingsIcon className="w-4 h-4 text-neutral-500" />
        </button>
      </div>

      {/* Pinned section */}
      <div className="flex flex-col py-2">
        <div className="flex items-center justify-between px-4 pb-1">
          <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
            Pinned
          </span>
          <span className="text-[10px] font-semibold text-red-500 uppercase tracking-widest cursor-pointer hover:text-red-600">
            Edit
          </span>
        </div>
        {pinnedNations.map((nation) => (
          <NationCard key={nation.name} {...nation} />
        ))}
      </div>

      <div className="h-px bg-neutral-100 mx-4" />

      {/* My Nations section */}
      <div className="flex flex-col py-2">
        <div className="flex items-center justify-between px-4 pb-1">
          <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
            Nations
          </span>
          <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
            Recent
          </span>
        </div>
        {myNations.map((nation) => (
          <NationCard key={nation.name} {...nation} />
        ))}
      </div>

      <div className="h-px bg-neutral-100 mx-4" />

      {/* Recommended Nations */}
      <div className="flex flex-col py-2">
        <div className="flex items-center justify-between px-4 pb-1">
          <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
            Recommended Nations
          </span>
        </div>
        {recommendedNations.map((nation) => (
          <NationCard key={nation.name} {...nation} />
        ))}
      </div>
    </aside>
  );
}
