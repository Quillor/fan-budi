import { useState } from "react";
import { useLocation } from "wouter";
import { MapPinIcon, CalendarIcon, UsersIcon, ChevronRightIcon, XIcon, ListIcon, MapIcon } from "lucide-react";
import { nationGames, nationLeague, WatchPartyEvent, NationGame } from "@/data/games";

const MOCK_USER_LAT = 35.8354;
const MOCK_USER_LNG = -78.5986;

function haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

interface EnrichedEvent extends WatchPartyEvent {
  gameId: string;
  gameLabel: string;
  league: string;
  distance: number;
}

function sportIcon(league: string): string {
  if (league === "NHL") return "fa-solid fa-hockey-puck";
  if (league === "NBA") return "fa-solid fa-basketball";
  return "fa-solid fa-football";
}

function gatherEvents(nationId: string): EnrichedEvent[] {
  const games: NationGame[] = nationGames[nationId] ?? [];
  const result: EnrichedEvent[] = [];
  for (const game of games) {
    if (!game.watchPartyEvents) continue;
    for (const ev of game.watchPartyEvents) {
      result.push({
        ...ev,
        gameId: game.id,
        gameLabel: `${game.homeTeam.abbreviation} vs ${game.awayTeam.abbreviation} · ${game.statusDetail}`,
        league: nationLeague[nationId] ?? "Other",
        distance: haversineDistance(MOCK_USER_LAT, MOCK_USER_LNG, ev.lat, ev.lng),
      });
    }
  }
  return result.sort((a, b) => a.distance - b.distance);
}

function EventDetail({ event, onClose }: { event: EnrichedEvent; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white dark:bg-neutral-950 overflow-y-auto">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-white dark:bg-neutral-950 z-10">
        <button onClick={onClose} data-testid="button-close-nation-event" className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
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
            <span className="text-[13px]">{event.attendeeCount} attending · {event.distance.toFixed(1)} mi away</span>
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

        <button data-testid="button-join-nation-event" className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-[14px] rounded-2xl transition-colors">
          Join Event
        </button>
      </div>
    </div>
  );
}

function EventCard({ event, onSelect, onGameClick }: { event: EnrichedEvent; onSelect: () => void; onGameClick: () => void }) {
  return (
    <div className="flex flex-col border border-neutral-200 dark:border-neutral-700 rounded-2xl overflow-hidden" data-testid={`card-nation-event-${event.id}`}>
      <img
        src={event.image}
        alt={event.venueName}
        className="w-full h-[130px] object-cover cursor-pointer"
        onClick={onSelect}
      />
      <div className="flex flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[14px] font-bold text-neutral-900 dark:text-white leading-tight cursor-pointer" onClick={onSelect}>{event.venueName}</p>
          <span className="flex-shrink-0 bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
            {event.distance.toFixed(1)} mi
          </span>
        </div>

        <button
          onClick={onGameClick}
          className="self-start flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-full px-2.5 py-1 text-[10px] font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
        >
          <i className={`${sportIcon(event.league)} text-[8px]`} />
          {event.gameLabel}
        </button>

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
          <button onClick={onSelect} className="flex items-center gap-1 text-[11px] font-semibold text-red-600">
            Details <ChevronRightIcon className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

function MapView({ events, locationLabel }: { events: EnrichedEvent[]; locationLabel: string }) {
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
    <div className="relative w-full rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700" style={{ height: 300 }}>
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

function deriveLocationLabel(events: EnrichedEvent[]): string {
  if (events.length === 0) return "Your Area";
  const addr = events[0].address;
  const parts = addr.split(",");
  if (parts.length >= 2) {
    return parts.slice(-2).map((s) => s.trim()).join(", ");
  }
  return addr;
}

export function NationEventsTab({ nationId }: { nationId: string }) {
  const [, navigate] = useLocation();
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [selectedEvent, setSelectedEvent] = useState<EnrichedEvent | null>(null);
  const events = gatherEvents(nationId);

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-neutral-400 px-4">
        <MapPinIcon className="w-10 h-10 opacity-30" />
        <p className="text-sm font-medium">No in-person events for this nation's games</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      {/* View toggle */}
      <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-[10px] p-[3px] w-full">
        <button
          onClick={() => setViewMode("list")}
          data-testid="button-nation-events-list"
          className={`flex-1 flex items-center justify-center gap-1.5 text-[12px] font-semibold py-1.5 rounded-[8px] transition-all ${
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
          data-testid="button-nation-events-map"
          className={`flex-1 flex items-center justify-center gap-1.5 text-[12px] font-semibold py-1.5 rounded-[8px] transition-all ${
            viewMode === "map"
              ? "bg-white dark:bg-neutral-700 text-neutral-950 dark:text-white shadow-sm"
              : "text-neutral-500 dark:text-neutral-400"
          }`}
        >
          <MapIcon className="w-3 h-3" />
          Map
        </button>
      </div>

      {viewMode === "map" ? (
        <MapView events={events} locationLabel={deriveLocationLabel(events)} />
      ) : (
        <div className="flex flex-col gap-3">
          {events.map((ev) => (
            <EventCard
              key={ev.id}
              event={ev}
              onSelect={() => setSelectedEvent(ev)}
              onGameClick={() => navigate(`/games/${ev.gameId}`)}
            />
          ))}
        </div>
      )}

      {selectedEvent && (
        <EventDetail event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
}
