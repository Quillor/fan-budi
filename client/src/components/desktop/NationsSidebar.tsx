import { ProfileLink } from "@/components/ProfileLink";

const pinnedNations = [
  {
    id: "carolina-hurricanes",
    name: "Carolina Hurricanes",
    handle: "@CaniacsNation",
    avatar: "/figmaAssets/image-4.png",
    lastPost: "2m ago",
    unread: true,
  },
];

const recentNations = [
  {
    id: "duke-nation",
    name: "Duke Nation",
    handle: "@DukeNation",
    avatar: "/figmaAssets/logo-duke-basketball.png",
    lastPost: "15m ago",
    unread: true,
  },
  {
    id: "nc-wolfpack",
    name: "NC State Wolfpack",
    handle: "@WolfpackNation",
    avatar: "/figmaAssets/logo-wolfpack-football.png",
    lastPost: "1hr ago",
    unread: false,
  },
];

const recommendedNations = [
  {
    id: "charlotte-hornets",
    name: "Charlotte Hornets",
    handle: "@HornetsFlock",
    avatar: "/figmaAssets/image-28.png",
    lastPost: "3hr ago",
    unread: false,
  },
  {
    id: "carolina-panthers",
    name: "Carolina Panthers",
    handle: "@KeepPounding",
    avatar: "/figmaAssets/image-20.png",
    lastPost: "5hr ago",
    unread: false,
  },
  {
    id: "unc-tarheels",
    name: "UNC Tar Heels",
    handle: "@TarHeelNation",
    avatar: "/figmaAssets/logo-tarheel.png",
    lastPost: "8hr ago",
    unread: false,
  },
  {
    id: "nc-courage",
    name: "NC Courage",
    handle: "@NCCourageFC",
    avatar: "/figmaAssets/image-28.png",
    lastPost: "10hr ago",
    unread: false,
  },
  {
    id: "wake-forest",
    name: "Wake Forest Demon Deacons",
    handle: "@GoDeacs",
    avatar: "/figmaAssets/logo-wake-forest.png",
    lastPost: "12hr ago",
    unread: false,
  },
  {
    id: "raleigh-fc",
    name: "Raleigh FC",
    handle: "@RaleighFC",
    avatar: "/figmaAssets/image-21.png",
    lastPost: "1d ago",
    unread: false,
  },
];

interface TeamCardProps {
  name: string;
  handle: string;
  avatar: string;
  lastPost: string;
  unread?: boolean;
}

function TeamCard({ name, handle, avatar, lastPost, unread }: TeamCardProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 w-full hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer transition-colors">
      <div className="relative shrink-0">
        <div
          className="w-10 h-10 rounded-full bg-cover bg-center bg-neutral-100 dark:bg-neutral-800"
          style={{ backgroundImage: `url(${avatar})` }}
        />
        {unread && (
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-600 border-2 border-white" />
        )}
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] truncate">
          {name}
        </span>
        <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] truncate">
          {handle}
        </span>
      </div>
      <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap shrink-0">
        {lastPost}
      </span>
    </div>
  );
}

export function NationsSidebar() {
  return (
    <aside className="flex flex-col w-full h-full overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
      {/* Sidebar header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-100 dark:border-neutral-800">
        <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 dark:text-white text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)] uppercase tracking-widest">
          Nations
        </span>
        <button className="text-red-600 font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-[length:var(--paragraph-mini-regular-font-size)] hover:underline">
          Browse
        </button>
      </div>

      {/* Pinned section */}
      <section className="flex flex-col">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] uppercase tracking-widest">
            Pinned
          </span>
          <button className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] hover:underline">
            Edit
          </button>
        </div>
        {pinnedNations.map((n) => (
          <TeamCard key={n.id} {...n} />
        ))}
      </section>

      {/* Recent nations */}
      <section className="flex flex-col mt-1">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] uppercase tracking-widest">
            Nations
          </span>
          <button className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] hover:underline">
            Recent
          </button>
        </div>
        {recentNations.map((n) => (
          <TeamCard key={n.id} {...n} />
        ))}
      </section>

      {/* Recommended nations */}
      <section className="flex flex-col mt-1">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] uppercase tracking-widest">
            Recommended Nations
          </span>
        </div>
        {recommendedNations.map((n) => (
          <TeamCard key={n.id} {...n} />
        ))}
      </section>
    </aside>
  );
}
