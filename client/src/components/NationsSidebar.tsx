import { PinIcon, UsersIcon } from "lucide-react";
import { useLocation } from "wouter";

interface TeamCardProps {
  avatar: string;
  name: string;
  league: string;
  memberCount: string;
  type: "pinned" | "joined" | "recommended";
  notificationCount?: string;
  nationId: string;
}

function NotificationBadge({ count }: { count: string }) {
  return (
    <div className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 rounded-full px-2.5 py-1 min-w-[36px] flex-shrink-0">
      <span className="text-[13px] font-normal text-neutral-950 dark:text-white leading-[21px]">
        {count}
      </span>
    </div>
  );
}

function JoinButton() {
  return (
    <button
      onClick={(e) => e.stopPropagation()}
      className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors rounded-full px-3 py-1.5 flex-shrink-0 min-w-[48px]"
    >
      <span className="text-[13px] font-semibold text-neutral-900 dark:text-white whitespace-nowrap leading-[21px]">
        Join
      </span>
    </button>
  );
}

function TeamCard({ avatar, name, league, memberCount, type, notificationCount, nationId }: TeamCardProps) {
  const [, navigate] = useLocation();
  return (
    <div
      className="flex items-center w-full pl-3 pr-2 py-2 gap-2 rounded hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer transition-colors"
      onClick={() => navigate(`/nation/${nationId}`)}
    >
      {/* Team logo */}
      <div className="relative flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <img
          src={avatar}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Name + meta */}
      <div className="flex flex-col flex-1 min-w-0">
        <span
          className="uppercase text-neutral-950 dark:text-white leading-[1.2] truncate"
          style={{
            fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
            fontSize: "var(--heading-3-font-size, 24px)",
            fontWeight: "var(--heading-3-font-weight, 600)",
            letterSpacing: "var(--heading-3-letter-spacing, -0.48px)",
          }}
        >
          {name}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-neutral-500 dark:text-neutral-400 text-[16px] leading-[1.5] font-normal whitespace-nowrap">
            {league}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-500 dark:text-neutral-400 text-[16px] leading-[1.5] font-normal whitespace-nowrap">
              {memberCount}
            </span>
            <UsersIcon className="w-3 h-3 text-neutral-500 dark:text-neutral-400 flex-shrink-0" />
          </div>
        </div>
      </div>

      {/* Right action */}
      {type === "pinned" && (
        <div className="flex items-center gap-1 flex-shrink-0">
          <div className="-rotate-45">
            <PinIcon className="w-5 h-5 text-neutral-500" />
          </div>
          {notificationCount && <NotificationBadge count={notificationCount} />}
        </div>
      )}
      {type === "joined" && notificationCount && (
        <NotificationBadge count={notificationCount} />
      )}
      {type === "recommended" && <JoinButton />}
    </div>
  );
}

const pinnedTeams: TeamCardProps[] = [
  {
    avatar: "/figmaAssets/logo-caniac-nation.png",
    name: "Caniac Nation",
    league: "NHL",
    memberCount: "2.1k",
    type: "pinned",
    notificationCount: "9+",
    nationId: "caniac-nation",
  },
];

const joinedTeams: TeamCardProps[] = [
  {
    avatar: "/figmaAssets/logo-wolfpack-football.png",
    name: "Wolfpack Football Nation",
    league: "ACC",
    memberCount: "2.1k",
    type: "joined",
    notificationCount: "9+",
    nationId: "wolfpack-football-nation",
  },
  {
    avatar: "/figmaAssets/logo-duke-basketball.png",
    name: "Duke Basketball Nation",
    league: "ACC",
    memberCount: "2.1k",
    type: "joined",
    notificationCount: "1+",
    nationId: "duke-basketball-nation",
  },
];

const recommendedTeams: TeamCardProps[] = [
  {
    avatar: "/figmaAssets/logo-clemson.png",
    name: "Clemson Nation",
    league: "ACC",
    memberCount: "2.1k",
    type: "recommended",
    nationId: "clemson-nation",
  },
  {
    avatar: "/figmaAssets/logo-hokie.png",
    name: "Hokie Nation",
    league: "ACC",
    memberCount: "2.1k",
    type: "recommended",
    nationId: "hokie-nation",
  },
  {
    avatar: "/figmaAssets/logo-tarheel.png",
    name: "Tarheel Nation",
    league: "ACC",
    memberCount: "2.1k",
    type: "recommended",
    nationId: "tarheel-nation",
  },
  {
    avatar: "/figmaAssets/logo-kentucky.png",
    name: "Warrior Nation",
    league: "NBA",
    memberCount: "2.1k",
    type: "recommended",
    nationId: "warrior-nation",
  },
  {
    avatar: "/figmaAssets/logo-wake-forest.png",
    name: "Laker Nation",
    league: "NBA",
    memberCount: "2.1k",
    type: "recommended",
    nationId: "laker-nation",
  },
  {
    avatar: "/figmaAssets/logo-georgia-tech.png",
    name: "Calgary Flames",
    league: "NHL",
    memberCount: "2.1k",
    type: "recommended",
    nationId: "calgary-flames",
  },
];

export function NationsSidebar() {
  return (
    <aside className="flex flex-col h-full w-full overflow-y-auto bg-white dark:bg-neutral-950">
      {/* Header — "NATIONS" in red heading font */}
      <div className="flex items-center justify-between px-4 h-10 border-b border-neutral-100 dark:border-neutral-800">
        <span
          className="text-red-600 dark:text-red-500 uppercase"
          style={{
            fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
            fontSize: "30px",
            fontWeight: 600,
            letterSpacing: "-0.3px",
          }}
        >
          NATIONS
        </span>
        {/* Settings icon */}
        <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
          <img
            src="/figmaAssets/pixel-color-override-hack.svg"
            alt="Settings"
            className="w-4 h-4 object-contain"
          />
        </button>
      </div>

      {/* PINNED section */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between px-4 pt-3 pb-0">
          <span
            className="text-red-600 uppercase"
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "var(--heading-3-font-size, 24px)",
              fontWeight: "var(--heading-3-font-weight, 600)",
              letterSpacing: "var(--heading-3-letter-spacing, -0.48px)",
            }}
          >
            PINNED
          </span>
          <span className="text-[17px] text-red-500 tracking-[-0.43px] cursor-pointer hover:text-red-600">
            EDIT
          </span>
        </div>
        <div className="flex flex-col pl-1 pr-2 py-1">
          {pinnedTeams.map((team) => (
            <TeamCard key={team.name} {...team} />
          ))}
        </div>
      </div>

      {/* Nations section */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between px-4 pt-3 pb-0">
          <span
            className="text-red-600 uppercase"
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "var(--heading-3-font-size, 24px)",
              fontWeight: "var(--heading-3-font-weight, 600)",
              letterSpacing: "var(--heading-3-letter-spacing, -0.48px)",
            }}
          >
            Nations
          </span>
          <span className="text-[17px] text-red-500 tracking-[-0.43px] cursor-pointer hover:text-red-600">
            RECENT
          </span>
        </div>
        <div className="flex flex-col pl-1 pr-2 py-1">
          {joinedTeams.map((team) => (
            <TeamCard key={team.name} {...team} />
          ))}
        </div>
      </div>

      {/* Recommended Nations section */}
      <div className="flex flex-col">
        <div className="flex items-center px-4 pt-3 pb-0">
          <span
            className="text-red-600 uppercase"
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "var(--heading-3-font-size, 24px)",
              fontWeight: "var(--heading-3-font-weight, 600)",
              letterSpacing: "var(--heading-3-letter-spacing, -0.48px)",
            }}
          >
            Recommended Nations
          </span>
        </div>
        <div className="flex flex-col pl-1 pr-2 py-1">
          {recommendedTeams.map((team) => (
            <TeamCard key={team.name} {...team} />
          ))}
        </div>
      </div>
    </aside>
  );
}
