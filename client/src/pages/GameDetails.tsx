import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { ChevronLeftIcon, TvIcon, MapPinIcon, UsersIcon, CalendarIcon, ListIcon, MapIcon, XIcon, MessageCircleIcon, ThumbsUpIcon, MessageSquareIcon } from "lucide-react";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { getGameById, getAllGames, FlatGame, WatchPartyEvent } from "@/data/games";

const MOCK_USER_LAT = 35.8354;
const MOCK_USER_LNG = -78.5986;

function haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/* ─── Watch party event detail panel ─── */
function WatchPartyDetail({ event, onClose }: { event: WatchPartyEvent; onClose: () => void }) {
  const dist = haversineDistance(MOCK_USER_LAT, MOCK_USER_LNG, event.lat, event.lng).toFixed(1);
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white dark:bg-neutral-950 overflow-y-auto">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-white dark:bg-neutral-950 z-10">
        <button onClick={onClose} data-testid="button-close-event-detail" className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
          <XIcon className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
        </button>
        <p className="text-[15px] font-bold text-neutral-900 dark:text-white truncate flex-1">{event.venueName}</p>
      </div>

      <img src={event.image} alt={event.venueName} className="w-full h-[200px] object-cover" />

      <div className="px-4 py-4 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
            <CalendarIcon className="w-4 h-4 flex-shrink-0" />
            <span className="text-[13px]">{event.dateTime}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
            <MapPinIcon className="w-4 h-4 flex-shrink-0" />
            <span className="text-[13px]">{event.address}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
            <UsersIcon className="w-4 h-4 flex-shrink-0" />
            <span className="text-[13px]">{event.attendeeCount} attending · {dist} mi away</span>
          </div>
        </div>

        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-4">
          <p className="text-[12px] font-bold text-neutral-400 uppercase tracking-widest mb-2">About this event</p>
          <p className="text-[14px] text-neutral-700 dark:text-neutral-300 leading-relaxed">{event.description}</p>
        </div>

        <div>
          <p className="text-[12px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Who's going ({event.attendeeCount})</p>
          <div className="flex flex-wrap gap-3">
            {event.attendees.map((a, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <img src={a.avatar} alt={a.name} className="w-10 h-10 rounded-full object-cover border-2 border-white dark:border-neutral-700 shadow" />
                <span className="text-[10px] text-neutral-500 dark:text-neutral-400 text-center whitespace-nowrap">{a.name}</span>
              </div>
            ))}
            {event.attendeeCount > event.attendees.length && (
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center border-2 border-white dark:border-neutral-700">
                  <span className="text-[10px] font-bold text-neutral-500">+{event.attendeeCount - event.attendees.length}</span>
                </div>
                <span className="text-[10px] text-neutral-400">more</span>
              </div>
            )}
          </div>
        </div>

        <button data-testid="button-join-event" className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-[14px] rounded-2xl transition-colors">
          Join Event
        </button>
      </div>
    </div>
  );
}

/* ─── Watch party event card ─── */
function WatchPartyCard({ event, onClick }: { event: WatchPartyEvent; onClick: () => void }) {
  const dist = haversineDistance(MOCK_USER_LAT, MOCK_USER_LNG, event.lat, event.lng).toFixed(1);
  return (
    <div
      onClick={onClick}
      data-testid={`card-event-${event.id}`}
      className="flex flex-col border border-neutral-200 dark:border-neutral-700 rounded-2xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <img src={event.image} alt={event.venueName} className="w-full h-[140px] object-cover" />
      <div className="flex flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white leading-tight">{event.venueName}</p>
          <span className="flex-shrink-0 bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
            {dist} mi
          </span>
        </div>
        <div className="flex items-center gap-1 text-neutral-500 dark:text-neutral-400">
          <CalendarIcon className="w-3 h-3 flex-shrink-0" />
          <span className="text-[11px]">{event.dateTime}</span>
        </div>
        <div className="flex items-center gap-1 text-neutral-500 dark:text-neutral-400">
          <MapPinIcon className="w-3 h-3 flex-shrink-0" />
          <span className="text-[11px] truncate">{event.address}</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-2">
              {event.attendees.slice(0, 3).map((a, i) => (
                <img key={i} src={a.avatar} alt={a.name} className="w-6 h-6 rounded-full object-cover border-2 border-white dark:border-neutral-800" />
              ))}
            </div>
            <span className="text-[11px] text-neutral-500 dark:text-neutral-400 ml-1">{event.attendeeCount} going</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); }}
            data-testid={`button-join-${event.id}`}
            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold px-3 py-1 rounded-full transition-colors"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Google Maps style static map ─── */
function StaticMapView({ events, locationLabel }: { events: WatchPartyEvent[]; locationLabel: string }) {
  const pinPositions = [
    { top: "28%", left: "35%" },
    { top: "42%", left: "62%" },
    { top: "55%", left: "28%" },
    { top: "35%", left: "72%" },
    { top: "68%", left: "55%" },
    { top: "22%", left: "50%" },
    { top: "60%", left: "40%" },
    { top: "45%", left: "45%" },
  ];
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700" style={{ height: 320 }}>
      <div className="absolute inset-0" style={{
        background: "linear-gradient(135deg, #e8f0e8 0%, #d4e4d4 25%, #e0ead4 50%, #f0f0e0 75%, #e8e0d8 100%)",
      }}>
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="40%" x2="100%" y2="38%" stroke="#888" strokeWidth="2" />
          <line x1="30%" y1="0" x2="28%" y2="100%" stroke="#888" strokeWidth="1.5" />
          <line x1="0" y1="65%" x2="100%" y2="60%" stroke="#888" strokeWidth="1.5" />
          <line x1="60%" y1="0" x2="65%" y2="100%" stroke="#888" strokeWidth="1.5" />
          <line x1="0" y1="20%" x2="45%" y2="15%" stroke="#aaa" strokeWidth="1" />
          <line x1="70%" y1="80%" x2="100%" y2="75%" stroke="#aaa" strokeWidth="1" />
          <line x1="45%" y1="0" x2="40%" y2="50%" stroke="#aaa" strokeWidth="1" />
          <rect x="15%" y="25%" width="8%" height="10%" rx="2" fill="#d4c8b8" opacity="0.4" />
          <rect x="55%" y="45%" width="12%" height="8%" rx="2" fill="#d4c8b8" opacity="0.4" />
          <rect x="35%" y="65%" width="6%" height="12%" rx="2" fill="#d4c8b8" opacity="0.4" />
          <rect x="75%" y="20%" width="10%" height="6%" rx="2" fill="#d4c8b8" opacity="0.3" />
        </svg>

        <div className="absolute top-[8px] left-[8px] bg-white rounded-md shadow px-2 py-1 z-20">
          <span className="text-[10px] font-semibold text-neutral-600">{locationLabel}</span>
        </div>

        <div className="absolute bottom-[8px] right-[8px] flex flex-col gap-0.5 z-20">
          <button className="w-7 h-7 bg-white rounded-t-md shadow flex items-center justify-center text-neutral-600 text-[16px] font-bold hover:bg-neutral-50">+</button>
          <button className="w-7 h-7 bg-white rounded-b-md shadow flex items-center justify-center text-neutral-600 text-[16px] font-bold hover:bg-neutral-50">−</button>
        </div>

        {/* User location - center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-4 h-4 rounded-full bg-blue-500 border-[3px] border-white shadow-lg" />
          <div className="absolute -inset-3 rounded-full bg-blue-500/15 animate-ping" style={{ animationDuration: "2s" }} />
        </div>

        {/* Event pins */}
        {events.slice(0, pinPositions.length).map((ev, i) => (
          <div
            key={ev.id}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ top: pinPositions[i].top, left: pinPositions[i].left }}
          >
            <div className="w-8 h-8 rounded-full bg-red-600 border-[3px] border-white shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <MapPinIcon className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── In Person section (for Overview bottom) ─── */
function InPersonSection({ game }: { game: FlatGame }) {
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [selectedEvent, setSelectedEvent] = useState<WatchPartyEvent | null>(null);
  const events = (game.watchPartyEvents ?? []).slice().sort((a, b) => {
    const da = haversineDistance(MOCK_USER_LAT, MOCK_USER_LNG, a.lat, a.lng);
    const db = haversineDistance(MOCK_USER_LAT, MOCK_USER_LNG, b.lat, b.lng);
    return da - db;
  });

  if (events.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 mt-4">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-bold text-neutral-400 uppercase tracking-widest">In-Person Events</p>
        <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-[8px] p-[2px]">
          <button
            onClick={() => setViewMode("list")}
            data-testid="button-view-list"
            className={`flex items-center justify-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-[6px] transition-all ${
              viewMode === "list"
                ? "bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-sm"
                : "text-neutral-500 dark:text-neutral-400"
            }`}
          >
            <ListIcon className="w-3 h-3" />
            List
          </button>
          <button
            onClick={() => setViewMode("map")}
            data-testid="button-view-map"
            className={`flex items-center justify-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-[6px] transition-all ${
              viewMode === "map"
                ? "bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-sm"
                : "text-neutral-500 dark:text-neutral-400"
            }`}
          >
            <MapIcon className="w-3 h-3" />
            Map
          </button>
        </div>
      </div>

      {viewMode === "map" ? (
        <StaticMapView events={events} locationLabel={events.length > 0 ? events[0].address.split(",").slice(-2).map(s => s.trim()).join(", ") : game.venue} />
      ) : (
        <div className="flex flex-col gap-3">
          {events.map((ev) => (
            <WatchPartyCard key={ev.id} event={ev} onClick={() => setSelectedEvent(ev)} />
          ))}
        </div>
      )}

      {selectedEvent && (
        <WatchPartyDetail event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
}

/* ─── Conversation feed post ─── */
interface ConversationPost {
  id: string;
  userName: string;
  userAvatar: string;
  timeAgo: string;
  content: string;
  likes: number;
  replies: number;
  phase: "pre-game" | "game" | "post-game";
}

function getConversationPosts(game: FlatGame): ConversationPost[] {
  const home = game.homeTeam.abbreviation;
  const away = game.awayTeam.abbreviation;

  return [
    {
      id: "post-1",
      userName: "DieHardFan42",
      userAvatar: "https://i.pravatar.cc/40?img=1",
      timeAgo: "3h ago",
      content: `Heading to the stadium early today! Who else is tailgating? ${home} all the way! 🔥`,
      likes: 24,
      replies: 8,
      phase: "pre-game",
    },
    {
      id: "post-2",
      userName: "SportsTalkSarah",
      userAvatar: "https://i.pravatar.cc/40?img=5",
      timeAgo: "2h 45m ago",
      content: `Key matchup to watch: their defense has been struggling against the spread offense. If ${home} can exploit the middle, it's going to be a long night for ${away}.`,
      likes: 47,
      replies: 12,
      phase: "pre-game",
    },
    {
      id: "post-3",
      userName: "CoachCorner",
      userAvatar: "https://i.pravatar.cc/40?img=8",
      timeAgo: "2h ago",
      content: "Lineup just dropped. Looks like they're going with the full-strength squad tonight. No surprises there.",
      likes: 31,
      replies: 5,
      phase: "pre-game",
    },
    {
      id: "post-4",
      userName: "GameDayGreg",
      userAvatar: "https://i.pravatar.cc/40?img=12",
      timeAgo: "1h 30m ago",
      content: "WHAT A PLAY! Did you see that move? Absolutely incredible. This is why we watch sports!",
      likes: 89,
      replies: 22,
      phase: "game",
    },
    {
      id: "post-5",
      userName: "StatNerd99",
      userAvatar: "https://i.pravatar.cc/40?img=15",
      timeAgo: "1h 15m ago",
      content: `${home} shooting 58% from the field right now. That's elite efficiency. ${away} needs to adjust their defensive scheme ASAP.`,
      likes: 35,
      replies: 9,
      phase: "game",
    },
    {
      id: "post-6",
      userName: "FanZoneKelly",
      userAvatar: "https://i.pravatar.cc/40?img=20",
      timeAgo: "1h ago",
      content: "The atmosphere in here is ELECTRIC! You can feel the energy through the screen. This is what rivalries are all about.",
      likes: 56,
      replies: 14,
      phase: "game",
    },
    {
      id: "post-7",
      userName: "HalftimeHero",
      userAvatar: "https://i.pravatar.cc/40?img=25",
      timeAgo: "45m ago",
      content: "That controversial call in the third is going to be talked about all week. I've watched the replay 10 times and I still can't tell.",
      likes: 42,
      replies: 31,
      phase: "game",
    },
    {
      id: "post-8",
      userName: "PostGamePete",
      userAvatar: "https://i.pravatar.cc/40?img=30",
      timeAgo: "20m ago",
      content: `What a game! GG to both teams. ${home} really showed up when it mattered. Can't wait for the rematch.`,
      likes: 67,
      replies: 18,
      phase: "post-game",
    },
    {
      id: "post-9",
      userName: "AnalysisAnna",
      userAvatar: "https://i.pravatar.cc/40?img=33",
      timeAgo: "10m ago",
      content: `Final thoughts: ${away} needs to work on their transition defense. Too many easy buckets the other way. ${home}'s depth was the difference tonight.`,
      likes: 28,
      replies: 7,
      phase: "post-game",
    },
    {
      id: "post-10",
      userName: "MVPvoter",
      userAvatar: "https://i.pravatar.cc/40?img=36",
      timeAgo: "5m ago",
      content: "Player of the game has to be #23. Absolutely dominated on both ends. Put some respect on that name!",
      likes: 93,
      replies: 25,
      phase: "post-game",
    },
  ];
}

function ConversationPostCard({ post }: { post: ConversationPost }) {
  return (
    <div className="flex gap-3 py-3" data-testid={`card-post-${post.id}`}>
      <img src={post.userAvatar} alt={post.userName} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[13px] font-bold text-neutral-900 dark:text-white">{post.userName}</span>
          <span className="text-[11px] text-neutral-400">{post.timeAgo}</span>
        </div>
        <p className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed mb-2">{post.content}</p>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-neutral-400 hover:text-red-500 transition-colors">
            <ThumbsUpIcon className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium">{post.likes}</span>
          </button>
          <button className="flex items-center gap-1 text-neutral-400 hover:text-blue-500 transition-colors">
            <MessageSquareIcon className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium">{post.replies}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ConversationTab({ game }: { game: FlatGame }) {
  const posts = getConversationPosts(game);
  const preGame = posts.filter((p) => p.phase === "pre-game");
  const gamePosts = posts.filter((p) => p.phase === "game");
  const postGame = posts.filter((p) => p.phase === "post-game");

  return (
    <div className="px-4 py-4 flex flex-col gap-2">
      {/* Compose area */}
      <div className="flex gap-3 mb-3 pb-3 border-b border-neutral-100 dark:border-neutral-800">
        <div className="w-9 h-9 rounded-full bg-neutral-200 dark:bg-neutral-700 flex-shrink-0 flex items-center justify-center">
          <span className="text-[11px] font-bold text-neutral-500">You</span>
        </div>
        <div className="flex-1">
          <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl px-4 py-3 text-[13px] text-neutral-400 cursor-text">
            Share your thoughts about this game...
          </div>
        </div>
      </div>

      {/* Pre-game section */}
      {preGame.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Pre-Game</span>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {preGame.map((p) => <ConversationPostCard key={p.id} post={p} />)}
          </div>
        </div>
      )}

      {/* Game section */}
      {gamePosts.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Game</span>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {gamePosts.map((p) => <ConversationPostCard key={p.id} post={p} />)}
          </div>
        </div>
      )}

      {/* Post-game section */}
      {postGame.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Post-Game</span>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {postGame.map((p) => <ConversationPostCard key={p.id} post={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Hero panel: split team colors with logos + scores ─── */
function GameHero({ game }: { game: FlatGame }) {
  const showScore = game.status === "LIVE" || game.status === "FINAL";

  return (
    <div className="relative w-full flex" style={{ height: 220 }}>
      <div
        className="flex-1 flex flex-col items-center justify-center gap-2"
        style={{ background: `linear-gradient(135deg, ${game.homeTeam.primaryColor}, ${game.homeTeam.primaryColor}99)` }}
      >
        <div className="w-20 h-20 rounded-full bg-white backdrop-blur flex items-center justify-center border-2 border-white/40 shadow-lg">
          <img src={game.homeTeam.logo} alt={game.homeTeam.name} className="w-14 h-14 object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>
        {showScore && game.homeTeam.score !== undefined ? (
          <span className="text-white font-black text-[48px] leading-none drop-shadow-lg">{game.homeTeam.score}</span>
        ) : (
          <div className="text-center">
            <p className="text-white text-[13px] font-bold drop-shadow">{game.homeTeam.name}</p>
            <p className="text-white/60 text-[11px]">{game.homeTeam.record}</p>
          </div>
        )}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none gap-2">
        <div className="w-px h-full bg-white/25 absolute" />
        <div className="relative bg-neutral-900/80 backdrop-blur rounded-2xl px-4 py-2 flex flex-col items-center gap-1">
          {game.status === "LIVE" && (
            <div className="flex items-center gap-1.5 bg-red-600 rounded-full px-2.5 py-0.5 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wide">LIVE</span>
            </div>
          )}
          <span className="text-white text-[11px] font-semibold text-center leading-tight">{game.statusDetail}</span>
        </div>
      </div>

      <div
        className="flex-1 flex flex-col items-center justify-center gap-2"
        style={{ background: `linear-gradient(225deg, ${game.awayTeam.primaryColor}, ${game.awayTeam.primaryColor}99)` }}
      >
        <div className="w-20 h-20 rounded-full bg-white backdrop-blur flex items-center justify-center border-2 border-white/40 shadow-lg">
          <img src={game.awayTeam.logo} alt={game.awayTeam.name} className="w-14 h-14 object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>
        {showScore && game.awayTeam.score !== undefined ? (
          <span className="text-white font-black text-[48px] leading-none drop-shadow-lg">{game.awayTeam.score}</span>
        ) : (
          <div className="text-center">
            <p className="text-white text-[13px] font-bold drop-shadow">{game.awayTeam.name}</p>
            <p className="text-white/60 text-[11px]">{game.awayTeam.record}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Detail body: venue, tabs, content ─── */
function GameBody({ game }: { game: FlatGame }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Overview", "Conversation", "Commentators"];

  return (
    <div className="flex flex-col bg-white dark:bg-neutral-950">
      {/* Team name row */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex-1 text-center">
          <p className="text-[14px] font-black text-neutral-900 dark:text-white uppercase" style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica" }}>
            {game.homeTeam.name}
          </p>
          <p className="text-[10px] text-neutral-400 font-medium">{game.homeTeam.record}</p>
        </div>
        <div className="px-3 flex flex-col items-center">
          <span className="text-[10px] font-bold text-neutral-400 uppercase">vs</span>
          <span className="text-[10px] text-neutral-400">{game.league}</span>
        </div>
        <div className="flex-1 text-center">
          <p className="text-[14px] font-black text-neutral-900 dark:text-white uppercase" style={{ fontFamily: "'Sofia Sans Extra Condensed', Helvetica" }}>
            {game.awayTeam.name}
          </p>
          <p className="text-[10px] text-neutral-400 font-medium">{game.awayTeam.record}</p>
        </div>
      </div>

      {/* Venue */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <i className="fa-solid fa-location-dot text-[13px] text-red-600" />
        <span className="text-[12px] text-neutral-600 font-medium">{game.venue}</span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-neutral-200 dark:border-neutral-800">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            data-testid={`button-tab-${tab.toLowerCase()}`}
            className={`flex-1 py-2.5 text-[12px] font-bold transition-colors ${
              activeTab === i ? "text-red-600 border-b-2 border-red-600" : "text-neutral-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {activeTab === 0 && (
        <div className="px-4 py-4 flex flex-col gap-4">
          {game.status === "LIVE" ? (
            <button data-testid="button-watch-live" className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-[14px] rounded-2xl flex items-center justify-center gap-2 transition-colors">
              <TvIcon className="w-4 h-4" />
              Watch Live
            </button>
          ) : game.status !== "FINAL" ? (
            <button data-testid="button-set-reminder" className="w-full py-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 font-bold text-[14px] rounded-2xl flex items-center justify-center gap-2 transition-colors">
              <i className="fa-regular fa-bell text-[13px]" />
              Set Reminder
            </button>
          ) : null}

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Status", value: game.status },
              { label: "League", value: game.league },
              { label: "Venue", value: game.venue.split("·")[0].trim() },
            ].map((s) => (
              <div key={s.label} className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 text-center">
                <p className="text-[10px] text-neutral-400 uppercase tracking-wide font-bold mb-1">{s.label}</p>
                <p className="text-[12px] font-bold text-neutral-800 dark:text-neutral-200 leading-tight">{s.value}</p>
              </div>
            ))}
          </div>

          {/* In-Person Events at bottom of Overview */}
          {game.hasInPerson && <InPersonSection game={game} />}
        </div>
      )}

      {/* Conversation tab */}
      {activeTab === 1 && <ConversationTab game={game} />}

      {/* Commentators tab */}
      {activeTab === 2 && (
        <div className="px-4 py-4 flex flex-col gap-3">
          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">On the call tonight</p>
          {game.commentators.map((c, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-2xl">
              <img src={c.avatar} alt={c.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-white dark:border-neutral-700 shadow-md flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{c.name}</p>
                <p className="text-[11px] text-neutral-500">{c.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Right sidebar: other games list ─── */
function OtherGamesList({ currentId, onGameClick }: { currentId: string; onGameClick: (id: string) => void }) {
  const others = getAllGames().filter((g) => g.id !== currentId).slice(0, 8);

  return (
    <aside className="flex flex-col h-full w-full overflow-y-auto bg-white dark:bg-neutral-950 border-l border-neutral-200 dark:border-neutral-800">
      <div className="sticky top-0 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-3 z-10">
        <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Other Games</span>
      </div>
      <div className="flex flex-col gap-2 px-3 py-3">
        {others.map((g) => (
          <div
            key={g.id}
            onClick={() => onGameClick(g.id)}
            data-testid={`card-other-game-${g.id}`}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer transition-colors border border-neutral-100 dark:border-neutral-800"
          >
            <div className="flex-shrink-0 flex rounded-lg overflow-hidden w-[64px] h-[40px]">
              <div className="flex-1 flex items-center justify-center" style={{ background: g.homeTeam.primaryColor + "aa" }}>
                <img src={g.homeTeam.logo} alt={g.homeTeam.name} className="w-7 h-7 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>
              <div className="flex-1 flex items-center justify-center" style={{ background: g.awayTeam.primaryColor + "aa" }}>
                <img src={g.awayTeam.logo} alt={g.awayTeam.name} className="w-7 h-7 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-neutral-800 dark:text-neutral-200 leading-tight truncate">
                {g.homeTeam.abbreviation} vs {g.awayTeam.abbreviation}
              </p>
              <p className="text-[9px] text-neutral-400">{g.statusDetail}</p>
            </div>

            {g.status === "LIVE" && (
              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

/* ─── Page ─── */
export function GameDetails() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const game = getGameById(params.id);

  if (!game) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-neutral-500">Game not found.</p>
        <button onClick={() => navigate("/games")} className="text-red-600 font-bold underline">Back to Games</button>
      </div>
    );
  }

  const handleGameClick = (id: string) => navigate(`/games/${id}`);

  return (
    <>
      {/* MOBILE */}
      <div className="flex lg:hidden flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-transparent">
          <button
            onClick={() => navigate("/games")}
            data-testid="button-back-games"
            className="w-9 h-9 flex items-center justify-center bg-black/40 backdrop-blur rounded-full text-white"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <span className="text-white font-bold text-[14px] drop-shadow">Game Details</span>
        </div>

        <div className="flex-1 overflow-y-auto pb-16">
          <GameHero game={game} />
          <GameBody game={game} />
        </div>

        <div className="fixed bottom-0 left-0 w-full z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">

            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800">
              <NationsSidebar />
            </div>

            <div className="flex-1 min-w-0 overflow-y-auto bg-white dark:bg-neutral-950">
              <div className="sticky top-0 z-10 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-4 py-2 flex items-center gap-2">
                <button
                  onClick={() => navigate("/games")}
                  className="flex items-center gap-1.5 text-neutral-500 hover:text-neutral-800 transition-colors text-[12px] font-medium"
                >
                  <ChevronLeftIcon className="w-4 h-4" />
                  All Games
                </button>
              </div>
              <div className="max-w-[696px] mx-auto">
                <GameHero game={game} />
                <GameBody game={game} />
              </div>
            </div>

            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800">
              <OtherGamesList currentId={game.id} onGameClick={handleGameClick} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
