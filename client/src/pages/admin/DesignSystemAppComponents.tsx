import { useState } from "react";
import { TrophyIcon } from "lucide-react";
import { PostCard, type PostCardBadge } from "@/components/PostCard";
import { NationLeaderboard } from "@/components/NationLeaderboard";
import { MessagesList } from "@/components/MessagesList";
import { ChatThread } from "@/components/ChatThread";
import { UserProfileCard } from "@/components/UserProfileCard";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { conversations, type Conversation } from "@/data/messagesData";
import { notifications, type Notification } from "@/data/notificationsData";
import { getProfileById } from "@/data/profiles";
import { getAllGames, type FlatGame } from "@/data/games";
import { getLeaderboard } from "@/data/leaderboard";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

function ComponentBlock({
  title,
  children,
  controls,
}: {
  title: string;
  children: React.ReactNode;
  controls?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden mb-5">
      <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <span className="text-[12px] font-mono font-semibold text-neutral-500 dark:text-neutral-400">{title}</span>
      </div>
      <div className="p-5 bg-white dark:bg-neutral-950 flex flex-wrap items-start gap-3">
        {children}
      </div>
      {controls && (
        <div className="px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-3 items-center">
          {controls}
        </div>
      )}
    </div>
  );
}

function ControlLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
      {children}
    </span>
  );
}

function SubSectionTitle({ label }: { label: string }) {
  return (
    <div className="mb-3 mt-6 first:mt-0">
      <h3 className="text-[16px] font-bold text-neutral-800 dark:text-neutral-200">{label}</h3>
      <div className="mt-1 h-px bg-neutral-100 dark:bg-neutral-800/60" />
    </div>
  );
}

type BadgeVariant = "athlete" | "mvp" | "sponsored" | "verified" | "default";
type MediaType = "none" | "image" | "video";

function PostCardDemo() {
  const [badgeVariant, setBadgeVariant] = useState<BadgeVariant>("athlete");
  const [mediaType, setMediaType] = useState<MediaType>("image");
  const [verified, setVerified] = useState(true);
  const [showCommunity, setShowCommunity] = useState(true);

  const badgeMap: Record<BadgeVariant, PostCardBadge> = {
    athlete: { icon: TrophyIcon, label: "Athlete", variant: "athlete" },
    mvp: { icon: TrophyIcon, label: "MVP", variant: "mvp" },
    sponsored: { label: "Sponsored", variant: "sponsored" },
    verified: { label: "Verified Fan", variant: "verified" },
    default: { label: "Fan", variant: "default" },
  };

  return (
    <ComponentBlock
      title="PostCard"
      controls={
        <>
          <ControlLabel>badge:</ControlLabel>
          <Select value={badgeVariant} onValueChange={(v) => setBadgeVariant(v as BadgeVariant)}>
            <SelectTrigger className="h-7 text-xs w-[120px]" data-testid="ds-postcard-badge-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["athlete", "mvp", "sponsored", "verified", "default"] as BadgeVariant[]).map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>media:</ControlLabel>
          <Select value={mediaType} onValueChange={(v) => setMediaType(v as MediaType)}>
            <SelectTrigger className="h-7 text-xs w-[100px]" data-testid="ds-postcard-media-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["none", "image", "video"] as MediaType[]).map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>verified:</ControlLabel>
          <Switch checked={verified} onCheckedChange={setVerified} data-testid="ds-postcard-verified-switch" />
          <ControlLabel>community:</ControlLabel>
          <Switch checked={showCommunity} onCheckedChange={setShowCommunity} data-testid="ds-postcard-community-switch" />
        </>
      }
    >
      <div className="w-full max-w-[375px]">
        <PostCard
          avatarSrc="/figmaAssets/image-4.png"
          avatarAlt="Jaccob Slavin"
          avatarFallback="JS"
          name="Jaccob Slavin"
          verified={verified}
          community={showCommunity ? "Carolina Hurricanes" : undefined}
          timestamp="2h"
          badges={[badgeMap[badgeVariant]]}
          body="Incredible atmosphere at PNC Arena tonight! Nothing beats the energy of Caniacs in full force. #LetsGoCanes 🔥🏒"
          imageSrc={mediaType === "image" ? "/figmaAssets/image-3-1.png" : undefined}
          videoSrc={mediaType === "video" ? "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" : undefined}
          likesCount="1.2k"
          commentsCount="85"
          sharesCount="23"
          postId="demo-post"
        />
      </div>
    </ComponentBlock>
  );
}

function PostComposerDemo() {
  return (
    <ComponentBlock title="PostComposer (inline preview)">
      <div className="w-full max-w-[375px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden bg-white dark:bg-neutral-950">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-700 flex-shrink-0">
            <img src="/figmaAssets/fan-sofia-rodriguez.png" alt="User" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[14px] font-bold text-neutral-950 dark:text-white">Sofia Rodriguez</p>
            <p className="text-[11px] text-neutral-400">Posting to Caniac Nation</p>
          </div>
        </div>
        <div className="px-4 py-3">
          <p className="text-[14px] text-neutral-400 dark:text-neutral-500 mb-3">What's on your mind?</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { icon: "fa-solid fa-users", label: "Nation", active: true },
              { icon: "fa-solid fa-tag", label: "Tag", active: false },
              { icon: "fa-solid fa-map-pin", label: "Location", active: false },
              { icon: "fa-solid fa-tv", label: "Game", active: false },
              { icon: "fa-solid fa-image", label: "Media", active: false },
              { icon: "fa-solid fa-chart-bar", label: "Poll", active: false },
            ].map((btn) => (
              <span
                key={btn.label}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border ${
                  btn.active
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400"
                }`}
              >
                <i className={`${btn.icon} text-[10px]`} />
                <span className="hidden sm:inline">{btn.label}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 px-4 py-2 border-t border-neutral-100 dark:border-neutral-800">
          <button className="px-4 py-1.5 rounded-full bg-red-600 text-white text-[13px] font-semibold opacity-50 cursor-not-allowed">
            Post
          </button>
        </div>
      </div>
    </ComponentBlock>
  );
}

function PostCardTextOnly() {
  return (
    <ComponentBlock title="PostCard — Text Only">
      <div className="w-full max-w-[375px]">
        <PostCard
          avatarSrc="/figmaAssets/fan-sofia-rodriguez.png"
          avatarAlt="Sofia Rodriguez"
          avatarFallback="SR"
          name="Sofia Rodriguez"
          verified={false}
          community="Caniac Nation"
          timestamp="45m"
          badges={[{ label: "Fan", variant: "default" }]}
          body="Who else is watching the game tonight? Let's gooo! This season has been absolutely incredible. The boys are on fire! 🔥"
          likesCount="342"
          commentsCount="28"
          sharesCount="5"
        />
      </div>
    </ComponentBlock>
  );
}

const typeIcon: Record<Notification["type"], { icon: string; color: string }> = {
  follow:  { icon: "fa-solid fa-user-plus",  color: "text-blue-500"   },
  like:    { icon: "fa-solid fa-heart",       color: "text-red-500"    },
  comment: { icon: "fa-solid fa-comment",     color: "text-green-500"  },
  mention: { icon: "fa-solid fa-at",          color: "text-purple-500" },
  nation:  { icon: "fa-solid fa-flag",        color: "text-red-600"    },
  game:    { icon: "fa-solid fa-trophy",      color: "text-amber-500"  },
  system:  { icon: "fa-solid fa-bell",        color: "text-neutral-500"},
};

function NotifItemDemo({ n }: { n: Notification }) {
  const { icon, color } = typeIcon[n.type];
  return (
    <div
      className={`w-full flex items-start gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 text-left ${!n.read ? "bg-red-50/40 dark:bg-red-950/10" : ""}`}
    >
      <div className="relative flex-shrink-0">
        <img
          src={n.avatar}
          alt={n.name}
          className="w-10 h-10 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800"
          onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${n.id}`; }}
        />
        <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white dark:bg-neutral-900 flex items-center justify-center shadow-sm">
          <i className={`${icon} ${color} text-[9px]`} />
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-[13px] leading-snug ${!n.read ? "font-medium text-neutral-900 dark:text-white" : "text-neutral-700 dark:text-neutral-400"}`}>
          {n.text}
        </p>
        <p className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-0.5">{n.time} ago</p>
      </div>
      {!n.read && <span className="w-2 h-2 rounded-full bg-red-600 flex-shrink-0 mt-1.5" />}
    </div>
  );
}

function NotificationsDemo() {
  const allTypes: Notification["type"][] = ["follow", "like", "comment", "mention", "nation", "game", "system"];
  const [selectedType, setSelectedType] = useState<Notification["type"]>("follow");

  const sampleNotif = notifications.find((n) => n.type === selectedType) ?? {
    id: "demo",
    type: selectedType,
    avatar: "/figmaAssets/fan-sofia-rodriguez.png",
    name: "Demo User",
    verified: false,
    text: `This is a ${selectedType} notification example.`,
    time: "5m",
    link: "/",
    read: false,
  };

  const readVersion = { ...sampleNotif, read: true };

  return (
    <ComponentBlock
      title="NotifItem"
      controls={
        <>
          <ControlLabel>type:</ControlLabel>
          <Select value={selectedType} onValueChange={(v) => setSelectedType(v as Notification["type"])}>
            <SelectTrigger className="h-7 text-xs w-[120px]" data-testid="ds-notif-type-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {allTypes.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <div className="w-full max-w-[375px] flex flex-col">
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1 px-2">Unread</p>
        <NotifItemDemo n={sampleNotif} />
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1 mt-3 px-2">Read</p>
        <NotifItemDemo n={readVersion} />
      </div>
    </ComponentBlock>
  );
}

interface TeamSide {
  logo: string;
  name: string;
  record?: string;
  player: string;
  avatar?: string;
  score?: string;
  teamColor: string;
  align: "left" | "right";
}

interface DemoGameCardData {
  featured?: boolean;
  left: TeamSide;
  right: TeamSide;
  footerTime: string;
  isLive?: boolean;
}

function flatGameToDemo(game: FlatGame): DemoGameCardData {
  const isLive = game.status === "LIVE";
  const c0 = game.commentators?.[0];
  const c1 = game.commentators?.[1];
  return {
    featured: isLive,
    left: {
      logo: game.homeTeam.logo,
      name: game.homeTeam.abbreviation,
      record: game.homeTeam.record,
      player: c0?.name ?? "",
      avatar: c0?.avatar,
      score: game.homeTeam.score !== undefined ? String(game.homeTeam.score) : undefined,
      teamColor: game.homeTeam.primaryColor,
      align: "left",
    },
    right: {
      logo: game.awayTeam.logo,
      name: game.awayTeam.abbreviation,
      record: game.awayTeam.record,
      player: c1?.name ?? "",
      avatar: c1?.avatar,
      score: game.awayTeam.score !== undefined ? String(game.awayTeam.score) : undefined,
      teamColor: game.awayTeam.primaryColor,
      align: "right",
    },
    footerTime: game.statusDetail,
    isLive,
  };
}

function DemoTeamHalf({ side, featured }: { side: TeamSide; featured?: boolean }) {
  const isLeft = side.align === "left";
  return (
    <div className="relative flex-1 h-full overflow-hidden flex flex-col justify-end pb-2 pt-1 px-1">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: side.teamColor }} />
      {side.avatar && (
        <img
          src={side.avatar}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1]"
          style={{ objectPosition: "top center" }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      )}
      <div
        className="absolute z-[2] pointer-events-none"
        style={{
          inset: 0,
          background: `linear-gradient(${isLeft ? "135deg" : "225deg"}, ${side.teamColor}cc 0%, ${side.teamColor}55 60%, transparent 80%)`,
        }}
      />
      <div
        className="absolute bottom-0 z-[3] pointer-events-none"
        style={{
          left: isLeft ? "auto" : 0,
          right: isLeft ? 0 : "auto",
          width: "75%",
          height: "71px",
          background: "linear-gradient(169deg, rgba(0,0,0,0) 22%, rgba(0,0,0,0.85) 84%)",
        }}
      />
      <div className={`relative z-[4] flex flex-col gap-px ${isLeft ? "items-start" : "items-end"}`}>
        <div className={`flex items-center gap-1 w-full ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
          <div className="relative flex-shrink-0 w-8 h-8 rounded-full overflow-hidden border border-white bg-white">
            <img
              src={side.logo}
              alt={side.name}
              className="absolute inset-0 w-full h-full object-contain p-0.5"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>
          <p
            className={`flex-1 min-w-0 text-[#fafafa] leading-[1.2] tracking-[-0.4px] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] ${isLeft ? "text-left" : "text-right"}`}
            style={{
              fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            {side.record ? `${side.name} · ${side.record}` : side.name}
          </p>
          {featured && side.score && (
            <span
              className="text-[#fafafa] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] leading-[1.2] tracking-[-1.1px] flex-shrink-0"
              style={{
                fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
                fontSize: "55px",
                fontWeight: 800,
              }}
            >
              {side.score}
            </span>
          )}
        </div>
        <p
          className={`text-[#fafafa] text-[14px] font-semibold leading-[20px] drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] whitespace-nowrap ${isLeft ? "text-left" : "text-right"}`}
        >
          {side.player}
        </p>
      </div>
    </div>
  );
}

function DemoGameCard({ game }: { game: DemoGameCardData }) {
  return (
    <div className="flex flex-col border border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden flex-shrink-0">
      <div className="flex w-full relative bg-neutral-900" style={{ height: game.featured ? "145px" : "122px" }}>
        <DemoTeamHalf side={game.left} featured={game.featured} />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/20 z-10" />
        <DemoTeamHalf side={game.right} featured={game.featured} />
      </div>
      <div className="flex items-center justify-between px-2 py-1 bg-white dark:bg-neutral-900">
        <span
          className="text-neutral-950 dark:text-white tracking-[-0.3px] whitespace-pre leading-none"
          style={{
            fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
            fontSize: "30px",
            fontWeight: 600,
          }}
        >
          {game.footerTime}
        </span>
        {game.isLive ? (
          <div className="flex items-center gap-1.5 bg-red-600 text-white text-[12px] font-semibold px-2 py-0.5 rounded-lg tracking-[0.18px]">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse flex-shrink-0" />
            <span>LIVE</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white text-[12px] font-semibold px-2 py-0.5 rounded-lg tracking-[0.18px]">
            <i className="fa-regular fa-bell text-[10px]" />
            <span>Notify me</span>
          </div>
        )}
      </div>
    </div>
  );
}

function GameCardDemo() {
  type GameStatusFilter = "LIVE" | "TODAY" | "UPCOMING" | "FINAL";
  const [status, setStatus] = useState<GameStatusFilter>("LIVE");
  const [featured, setFeatured] = useState(true);
  const [compact, setCompact] = useState(false);

  const allGames = getAllGames();
  const matchGame = allGames.find((g) => g.status === status) ?? allGames[0];
  if (!matchGame) return <ComponentBlock title="GameCard"><p className="text-neutral-400 text-sm">No game data available</p></ComponentBlock>;
  const demo = flatGameToDemo(matchGame);
  demo.featured = featured && !compact;
  demo.isLive = status === "LIVE";
  if (!demo.isLive) {
    demo.left.score = undefined;
    demo.right.score = undefined;
  }
  if (status === "FINAL") {
    demo.left.score = "3";
    demo.right.score = "1";
    demo.footerTime = "FINAL";
  }

  return (
    <ComponentBlock
      title="GameCard"
      controls={
        <>
          <ControlLabel>status:</ControlLabel>
          <Select value={status} onValueChange={(v) => setStatus(v as GameStatusFilter)}>
            <SelectTrigger className="h-7 text-xs w-[120px]" data-testid="ds-gamecard-status-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["LIVE", "TODAY", "UPCOMING", "FINAL"] as GameStatusFilter[]).map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>featured:</ControlLabel>
          <Switch checked={featured} onCheckedChange={setFeatured} data-testid="ds-gamecard-featured-switch" />
          <ControlLabel>compact:</ControlLabel>
          <Switch checked={compact} onCheckedChange={setCompact} data-testid="ds-gamecard-compact-switch" />
        </>
      }
    >
      <div className={compact ? "w-full max-w-[220px]" : "w-full max-w-[375px]"}>
        <DemoGameCard game={demo} />
      </div>
    </ComponentBlock>
  );
}

function TeamCardDemo() {
  type TeamVariant = "pinned" | "joined" | "recommended";
  const [variant, setVariant] = useState<TeamVariant>("pinned");

  const teams: Record<TeamVariant, { avatar: string; name: string; league: string; memberCount: string; notificationCount?: string }> = {
    pinned: { avatar: "/figmaAssets/logo-caniac-nation.png", name: "Caniac Nation", league: "NHL", memberCount: "2.1k", notificationCount: "9+" },
    joined: { avatar: "/figmaAssets/logo-wolfpack-football.png", name: "Wolfpack Football Nation", league: "ACC", memberCount: "2.1k", notificationCount: "3" },
    recommended: { avatar: "/figmaAssets/logo-clemson.png", name: "Clemson Nation", league: "ACC", memberCount: "2.1k" },
  };

  const team = teams[variant];

  return (
    <ComponentBlock
      title="TeamCard (NationsSidebar)"
      controls={
        <>
          <ControlLabel>variant:</ControlLabel>
          <Select value={variant} onValueChange={(v) => setVariant(v as TeamVariant)}>
            <SelectTrigger className="h-7 text-xs w-[130px]" data-testid="ds-teamcard-variant-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["pinned", "joined", "recommended"] as TeamVariant[]).map((v) => (
                <SelectItem key={v} value={v}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <div className="w-full max-w-[320px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
        <div className="flex items-center w-full pl-3 pr-2 py-2 gap-2">
          <div className="relative flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
            <img src={team.avatar} alt={team.name} className="absolute inset-0 w-full h-full object-cover" />
          </div>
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
              {team.name}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-neutral-500 dark:text-neutral-400 text-[16px] leading-[1.5] font-normal">{team.league}</span>
              <span className="text-neutral-500 dark:text-neutral-400 text-[16px] leading-[1.5] font-normal">{team.memberCount}</span>
            </div>
          </div>
          {variant === "pinned" && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <div className="-rotate-45">
                <i className="fa-solid fa-thumbtack text-neutral-500 text-[16px]" />
              </div>
              {team.notificationCount && (
                <div className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 rounded-full px-2.5 py-1 min-w-[36px]">
                  <span className="text-[13px] font-normal text-neutral-950 dark:text-white">{team.notificationCount}</span>
                </div>
              )}
            </div>
          )}
          {variant === "joined" && team.notificationCount && (
            <div className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 rounded-full px-2.5 py-1 min-w-[36px]">
              <span className="text-[13px] font-normal text-neutral-950 dark:text-white">{team.notificationCount}</span>
            </div>
          )}
          {variant === "recommended" && (
            <div className="flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 rounded-full px-3 py-1.5 flex-shrink-0">
              <span className="text-[13px] font-semibold text-neutral-900 dark:text-white">Join</span>
            </div>
          )}
        </div>
      </div>
    </ComponentBlock>
  );
}

function NationLeaderboardDemo() {
  const [color, setColor] = useState("#CE1126");
  const [highlightUser, setHighlightUser] = useState("none");
  const colors = [
    { label: "Canes Red", value: "#CE1126" },
    { label: "Duke Blue", value: "#003087" },
    { label: "Wolfpack Red", value: "#CC0000" },
    { label: "Lakers Purple", value: "#552583" },
    { label: "Warriors Blue", value: "#1D428A" },
  ];

  const entries = getLeaderboard("caniac-nation");
  const userOptions = [
    { label: "None", value: "none" },
    ...entries.slice(0, 5).map((e) => ({ label: e.name, value: e.userId })),
  ];

  return (
    <ComponentBlock
      title="NationLeaderboard"
      controls={
        <>
          <ControlLabel>primary color:</ControlLabel>
          <Select value={color} onValueChange={setColor}>
            <SelectTrigger className="h-7 text-xs w-[140px]" data-testid="ds-leaderboard-color-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {colors.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c.value }} />
                    {c.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>highlight user:</ControlLabel>
          <Select value={highlightUser} onValueChange={setHighlightUser}>
            <SelectTrigger className="h-7 text-xs w-[160px]" data-testid="ds-leaderboard-highlight-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {userOptions.map((u) => (
                <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <div className="w-full max-w-[375px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
        <NationLeaderboard nationId="caniac-nation" primaryColor={color} highlightUserId={highlightUser === "none" ? undefined : highlightUser} />
      </div>
    </ComponentBlock>
  );
}

function MessagesDemo() {
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(conversations[0] ?? null);
  if (!selectedConv) return <ComponentBlock title="MessagesList + ChatThread + UserProfileCard"><p className="text-neutral-400 text-sm">No conversation data available</p></ComponentBlock>;

  return (
    <ComponentBlock title="MessagesList + ChatThread + UserProfileCard">
      <div className="w-full flex gap-3 overflow-hidden" style={{ height: "420px" }}>
        <div className="w-[280px] flex-shrink-0 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
          <MessagesList
            activeId={selectedConv.id}
            onSelect={setSelectedConv}
          />
        </div>
        <div className="flex-1 min-w-[280px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
          <ChatThread conversation={selectedConv} />
        </div>
        <div className="w-[240px] flex-shrink-0 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden hidden xl:block">
          <UserProfileCard conversation={selectedConv} />
        </div>
      </div>
    </ComponentBlock>
  );
}

function ProfileHeaderDemo() {
  const [following, setFollowing] = useState(false);
  const [profileId, setProfileId] = useState("jaccob-slavin");
  const [showVerified, setShowVerified] = useState(true);
  const [showBadge, setShowBadge] = useState(true);

  const profileOptions = [
    { id: "jaccob-slavin", label: "Jaccob Slavin (Athlete)" },
    { id: "fanbudi-media", label: "FanBudi Media" },
    { id: "sofia-rodriguez", label: "Sofia Rodriguez (Fan)" },
    { id: "marcus-thompson", label: "Marcus Thompson (Fan)" },
  ];

  const profile = getProfileById(profileId);
  if (!profile) return null;

  const bannerClass = profile.banner
    ? "w-full h-[160px] bg-cover bg-center"
    : profile.bannerGradient
    ? `w-full h-[160px] bg-gradient-to-br ${profile.bannerGradient}`
    : "w-full h-[160px] bg-neutral-200";

  return (
    <ComponentBlock
      title="ProfileHeader"
      controls={
        <>
          <ControlLabel>profile:</ControlLabel>
          <Select value={profileId} onValueChange={setProfileId}>
            <SelectTrigger className="h-7 text-xs w-[200px]" data-testid="ds-profile-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {profileOptions.map((p) => (
                <SelectItem key={p.id} value={p.id}>{p.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ControlLabel>following:</ControlLabel>
          <Switch checked={following} onCheckedChange={setFollowing} data-testid="ds-profile-following-switch" />
          <ControlLabel>verified:</ControlLabel>
          <Switch checked={showVerified} onCheckedChange={setShowVerified} data-testid="ds-profile-verified-switch" />
          <ControlLabel>badge:</ControlLabel>
          <Switch checked={showBadge} onCheckedChange={setShowBadge} data-testid="ds-profile-badge-switch" />
        </>
      }
    >
      <div className="w-full max-w-[375px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden bg-white dark:bg-neutral-950">
        <div className={bannerClass} style={profile.banner ? { backgroundImage: `url(${profile.banner})` } : {}} />
        <div className="relative px-4 pb-3 bg-white dark:bg-neutral-950">
          <div className="flex items-end justify-between -mt-10 mb-3">
            <div className="w-[76px] h-[76px] rounded-full border-4 border-white dark:border-neutral-950 overflow-hidden bg-neutral-100 dark:bg-neutral-800 flex-shrink-0 shadow-sm">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${profile.id}`; }}
              />
            </div>
            <div className="flex items-center gap-2 pt-12">
              <button className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-700 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                <i className="fa-regular fa-envelope text-[14px] text-neutral-700 dark:text-neutral-300" />
              </button>
              <button
                onClick={() => setFollowing(!following)}
                className={`flex items-center gap-1.5 h-9 px-5 rounded-full text-[13px] font-semibold transition-colors ${
                  following
                    ? "border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:bg-red-50 dark:hover:bg-red-950/30 hover:border-red-300 hover:text-red-600"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
              >
                {following ? (
                  <><i className="fa-solid fa-check text-[11px]" />Following</>
                ) : (
                  <><i className="fa-solid fa-user-plus text-[11px]" />Follow</>
                )}
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[16px] font-bold text-neutral-950 dark:text-white">{profile.name}</span>
            {showVerified && profile.verified && <i className="fa-solid fa-circle-check text-[14px] text-red-600" />}
            {showBadge && profile.badge && (
              <span className="text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full">
                {profile.badge}
              </span>
            )}
          </div>
          {profile.username && (
            <p className="text-[13px] text-neutral-500 dark:text-neutral-400 mb-1">{profile.username}</p>
          )}
          <span className="inline-flex items-center gap-1 text-[12px] text-red-600 font-medium mb-2">
            <i className="fa-solid fa-flag text-[10px]" />
            {profile.community}
          </span>
          <p className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed mb-3">{profile.bio}</p>
          <div className="flex items-center gap-6 py-3 border-t border-neutral-100 dark:border-neutral-800">
            {[
              { label: "Posts", value: profile.postsCount },
              { label: "Followers", value: profile.followers },
              { label: "Following", value: profile.following },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col items-center gap-0.5">
                <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{value}</span>
                <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ComponentBlock>
  );
}

function SearchDemo() {
  const trending = [
    { tag: "#LetsGoCanes", posts: "14.2K posts" },
    { tag: "#LakeShow", posts: "31.8K posts" },
    { tag: "#DubNation", posts: "9.4K posts" },
    { tag: "#GoPackGo", posts: "6.7K posts" },
    { tag: "#MarchMadness", posts: "88.3K posts" },
  ];

  const suggestedPeople = [
    { name: "LeBron James", subtitle: "Laker Nation · 4.2M followers", avatar: `https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png`, verified: true },
    { name: "Stephen Curry", subtitle: "Warrior Nation · 3.8M followers", avatar: `https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png`, verified: true },
    { name: "Sebastian Aho", subtitle: "Caniacs Nation · 1.2M followers", avatar: `https://assets.nhle.com/mugs/nhl/20242025/CAR/8478427.png`, verified: true },
  ];

  return (
    <ComponentBlock title="Search Components (Trending + People)">
      <div className="w-full max-w-[375px] flex flex-col gap-4">
        <div>
          <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-2 px-1">Trending</p>
          <div className="flex flex-wrap gap-2">
            {trending.map((t) => (
              <div key={t.tag} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <div className="flex flex-col">
                  <span className="text-[13px] font-semibold text-neutral-900 dark:text-white">{t.tag}</span>
                  <span className="text-[11px] text-neutral-400">{t.posts}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-2 px-1">Suggested People</p>
          <div className="flex flex-col border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
            {suggestedPeople.map((p) => (
              <div key={p.name} className="flex items-center gap-3 px-3 py-2.5 border-b border-neutral-100 dark:border-neutral-800 last:border-b-0">
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-10 h-10 rounded-full object-cover bg-neutral-100 dark:bg-neutral-800"
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${p.name}`; }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[13px] font-semibold text-neutral-900 dark:text-white truncate">{p.name}</span>
                    {p.verified && <i className="fa-solid fa-circle-check text-[10px] text-red-600 flex-shrink-0" />}
                  </div>
                  <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{p.subtitle}</span>
                </div>
                <button className="px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-[12px] font-semibold transition-colors flex-shrink-0">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ComponentBlock>
  );
}

function NationCardDemo() {
  const [joined, setJoined] = useState(false);
  const [primaryColor, setPrimaryColor] = useState("#CE1126");
  const colorOptions = [
    { label: "Canes Red", value: "#CE1126" },
    { label: "Duke Blue", value: "#003087" },
    { label: "Wolfpack Red", value: "#CC0000" },
    { label: "Lakers Purple", value: "#552583" },
    { label: "Warriors Blue", value: "#1D428A" },
  ];

  return (
    <ComponentBlock
      title="NationCard (Hero)"
      controls={
        <>
          <ControlLabel>joined:</ControlLabel>
          <Switch checked={joined} onCheckedChange={setJoined} data-testid="ds-nationcard-joined-switch" />
          <ControlLabel>primary color:</ControlLabel>
          <Select value={primaryColor} onValueChange={setPrimaryColor}>
            <SelectTrigger className="h-7 text-xs w-[140px]" data-testid="ds-nationcard-color-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {colorOptions.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c.value }} />
                    {c.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    >
      <div className="w-full max-w-[375px]">
        <div className="relative rounded-xl overflow-hidden" style={{ height: "180px" }}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/figmaAssets/image-3-1.png)" }}
          />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${primaryColor}cc 0%, ${primaryColor}44 40%, transparent 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/80 bg-white flex-shrink-0">
                <img src="/figmaAssets/logo-caniac-nation.png" alt="Caniac Nation" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-white uppercase leading-[1.1] drop-shadow-md"
                  style={{
                    fontFamily: "var(--heading-3-font-family, 'Sofia Sans Extra Condensed', Helvetica)",
                    fontSize: "28px",
                    fontWeight: 700,
                    letterSpacing: "-0.5px",
                  }}
                >
                  Caniac Nation
                </span>
                <span className="text-white/70 text-[13px]">NHL · 8.2K members</span>
              </div>
            </div>
            <button
              onClick={() => setJoined(!joined)}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors flex-shrink-0 ${
                joined
                  ? "bg-white/20 backdrop-blur text-white border border-white/30"
                  : "bg-red-600 hover:bg-red-700 text-white"
              }`}
            >
              {joined ? "Joined" : "Join"}
            </button>
          </div>
        </div>
      </div>
    </ComponentBlock>
  );
}

function PlayClipDemo() {
  const [muted, setMuted] = useState(true);
  const [active, setActive] = useState(true);

  return (
    <ComponentBlock
      title="ClipCard (Vertical Video)"
      controls={
        <>
          <ControlLabel>muted:</ControlLabel>
          <Switch checked={muted} onCheckedChange={setMuted} data-testid="ds-clip-muted-switch" />
          <ControlLabel>active:</ControlLabel>
          <Switch checked={active} onCheckedChange={setActive} data-testid="ds-clip-active-switch" />
        </>
      }
    >
      <div className="flex gap-3">
        <div className={`relative w-[180px] h-[320px] rounded-xl overflow-hidden bg-neutral-900 flex-shrink-0 border ${active ? "border-red-500 ring-2 ring-red-500/30" : "border-neutral-200 dark:border-neutral-800"}`}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
          {!active && (
            <div className="absolute inset-0 flex items-center justify-center z-[5]">
              <div className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-white fill-white ml-1" aria-hidden>
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
            </div>
          )}
          <div className="absolute top-3 left-3 right-3 flex items-center gap-2 z-10">
            <div className="w-8 h-8 rounded-full bg-neutral-600 overflow-hidden border border-white/30">
              <img src="/figmaAssets/logo-caniac-nation.png" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-white text-[12px] font-semibold drop-shadow truncate block">Caniac Nation</span>
            </div>
          </div>
          <div className="absolute bottom-3 left-3 right-10 z-10">
            <p className="text-white text-[11px] drop-shadow leading-snug line-clamp-2">Storm surge celebration after the OT win! 🏒🔥</p>
          </div>
          <div className="absolute bottom-12 right-2 flex flex-col items-center gap-3 z-10">
            <div className="flex flex-col items-center gap-0.5">
              <div className="w-9 h-9 rounded-full bg-black/30 backdrop-blur flex items-center justify-center">
                <svg viewBox="0 0 24 24" width={20} height={20} stroke="white" strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" />
                  <path d="M18 9h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" />
                  <path d="M6 4h12v9a6 6 0 0 1-12 0V4z" />
                  <path d="M9 21h6" /><path d="M12 17v4" />
                </svg>
              </div>
              <span className="text-white text-[10px] font-semibold drop-shadow">2.4k</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <div className="w-9 h-9 rounded-full bg-black/30 backdrop-blur flex items-center justify-center">
                <i className="fa-regular fa-comment text-white text-[16px]" />
              </div>
              <span className="text-white text-[10px] font-semibold drop-shadow">186</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <div className="w-9 h-9 rounded-full bg-black/30 backdrop-blur flex items-center justify-center">
                <i className="fa-solid fa-share text-white text-[16px]" />
              </div>
              <span className="text-white text-[10px] font-semibold drop-shadow">54</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <div className="w-9 h-9 rounded-full bg-black/30 backdrop-blur flex items-center justify-center">
                <i className={`fa-solid ${muted ? "fa-volume-xmark" : "fa-volume-high"} text-white text-[14px]`} />
              </div>
              <span className="text-white text-[9px] font-medium drop-shadow">{muted ? "Unmute" : "Mute"}</span>
            </div>
          </div>
          {active && (
            <div className="absolute top-3 right-3 z-10">
              <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[9px] font-bold uppercase tracking-wide">Playing</span>
            </div>
          )}
        </div>
      </div>
    </ComponentBlock>
  );
}

function NavigationDemo() {
  return (
    <ComponentBlock title="MobileNavigation + NationsSidebar + GamesSidebar">
      <div className="w-full flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Mobile Navigation Bar</p>
          <div className="w-full max-w-[375px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
            <div className="flex items-center justify-around bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 h-14 px-2">
              {[
                { icon: "fa-solid fa-house", label: "Home", active: true },
                { icon: "fa-solid fa-play", label: "Play", active: false },
                { icon: "fa-solid fa-trophy", label: "Games", active: false },
                { icon: "fa-solid fa-flag", label: "Nations", active: false },
                { icon: "fa-solid fa-envelope", label: "Messages", active: false },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-0.5 cursor-pointer">
                  <i className={`${item.icon} text-[18px] ${item.active ? "text-red-600" : "text-neutral-400 dark:text-neutral-500"}`} />
                  <span className={`text-[10px] ${item.active ? "font-semibold text-red-600" : "text-neutral-400 dark:text-neutral-500"}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto">
          <div className="flex flex-col gap-1 flex-shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Nations Sidebar (real component)</p>
            <div className="w-[280px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden" style={{ maxHeight: "320px", overflowY: "auto" }}>
              <NationsSidebar />
            </div>
          </div>
          <div className="flex flex-col gap-1 flex-shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Games Sidebar (real component)</p>
            <div className="w-[280px] border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden" style={{ maxHeight: "320px", overflowY: "auto" }}>
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </ComponentBlock>
  );
}

export function AppComponentsSection() {
  return (
    <div>
      <div id="app-components" className="mb-6 pt-2">
        <h2 className="text-[22px] font-bold text-neutral-900 dark:text-white">App Components</h2>
        <div className="mt-1 h-px bg-neutral-200 dark:bg-neutral-800" />
      </div>

      <SubSectionTitle label="Feed" />
      <PostCardDemo />
      <PostComposerDemo />
      <PostCardTextOnly />

      <SubSectionTitle label="Play" />
      <PlayClipDemo />

      <SubSectionTitle label="Games" />
      <GameCardDemo />

      <SubSectionTitle label="Nations" />
      <NationCardDemo />
      <TeamCardDemo />
      <NationLeaderboardDemo />

      <SubSectionTitle label="Messages" />
      <MessagesDemo />

      <SubSectionTitle label="Profiles" />
      <ProfileHeaderDemo />

      <SubSectionTitle label="Notifications" />
      <NotificationsDemo />

      <SubSectionTitle label="Search" />
      <SearchDemo />

      <SubSectionTitle label="Navigation" />
      <NavigationDemo />
    </div>
  );
}