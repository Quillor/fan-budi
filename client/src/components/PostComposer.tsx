import { useState, useRef, useEffect, useCallback } from "react";
import { XIcon, ImageIcon, MapPinIcon, TagIcon, TvIcon, XCircleIcon, SendIcon, BarChart3Icon, PlusIcon, Trash2Icon, ArrowLeftIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAllGames } from "@/data/games";
import { nations } from "@/data/nations";
import { addPost, addComment, NewPost } from "@/store/feedStore";
import { useUser } from "@/store/userStore";

const JOINED_NATION_IDS = ["caniac-nation", "wolfpack-football-nation", "duke-basketball-nation"];
const joinedNations = nations.filter((n) => JOINED_NATION_IDS.includes(n.id));

const MOCK_USERS = [
  { id: "u1", name: "Carlos Mendez", avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "u2", name: "Sofia Rodriguez", avatar: "/figmaAssets/fan-sofia-rodriguez.png" },
  { id: "u3", name: "Mike Patterson", avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "u4", name: "Darnell Williams", avatar: "/figmaAssets/fan-darnell-williams.png" },
  { id: "u5", name: "Marcus Thompson", avatar: "/figmaAssets/fan-marcus-thompson.png" },
  { id: "u6", name: "Kevin O'Brien", avatar: "/figmaAssets/fan-kevin-obrien.png" },
];

const CITY_SUGGESTIONS = [
  "Raleigh, NC", "Charlotte, NC", "Durham, NC",
  "New York, NY", "Los Angeles, CA", "Chicago, IL",
  "Miami, FL", "Atlanta, GA", "Boston, MA",
  "Nashville, TN", "Houston, TX", "Denver, CO",
  "Calgary, AB", "Toronto, ON", "Vancouver, BC",
];

export type ComposerVariant = "create" | "comment" | "reply";

export interface ComposerParentPost {
  id: string;
  author: string;
  avatar: string;
  community: string;
  text: string;
}

export interface ComposerParentComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
}

interface PostComposerProps {
  variant: ComposerVariant;
  onClose: () => void;
  parentPost?: ComposerParentPost;
  parentComment?: ComposerParentComment;
  inline?: boolean;
}


type PanelKey = "nations" | "tag" | "location" | "game" | "media" | "poll";

const PANEL_LABELS: Record<PanelKey, string> = {
  nations: "Post to Nation",
  tag: "Tag a Fan",
  location: "Location",
  game: "Tag a Game",
  media: "Photo",
  poll: "Create Poll",
};

/* ─── Toolbar ─── */
function ComposerToolbar({
  onNation, onTag, onLocation, onGame, onMedia, onPoll,
  hasNation, hasTag, hasLocation, hasGame, hasMedia, hasPoll,
  showPoll = true,
  activePanel,
  disableMedia, disablePoll,
}: {
  onNation: () => void; onTag: () => void; onLocation: () => void;
  onGame: () => void; onMedia: () => void; onPoll: () => void;
  hasNation: boolean; hasTag: boolean; hasLocation: boolean;
  hasGame: boolean; hasMedia: boolean; hasPoll: boolean;
  showPoll?: boolean;
  activePanel: PanelKey | null;
  disableMedia?: boolean;
  disablePoll?: boolean;
}) {
  const btn = (
    key: PanelKey,
    active: boolean,
    icon: React.ReactNode,
    label: string,
    onClick: () => void,
    disabled?: boolean,
  ) => {
    const isOpen = activePanel === key;
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        title={disabled ? `Remove ${key === "media" ? "poll" : "image"} first` : isOpen ? `Close ${label}` : label}
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors border ${
          disabled
            ? "opacity-40 cursor-not-allowed bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-400 dark:text-neutral-500"
            : isOpen
            ? "bg-neutral-200 dark:bg-neutral-700 border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-200"
            : active
            ? "bg-red-50 border-red-200 text-red-600"
            : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700"
        }`}
      >
        {icon}
        <span className="hidden sm:inline">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {btn("nations", hasNation, <i className="fa-solid fa-users text-[10px]" />, "Nation", onNation)}
      {btn("tag", hasTag, <TagIcon className="w-3 h-3" />, "Tag", onTag)}
      {btn("location", hasLocation, <MapPinIcon className="w-3 h-3" />, "Location", onLocation)}
      {btn("game", hasGame, <TvIcon className="w-3 h-3" />, "Game", onGame)}
      {btn("media", hasMedia, <ImageIcon className="w-3 h-3" />, "Media", onMedia, disableMedia)}
      {showPoll && btn("poll", hasPoll, <BarChart3Icon className="w-3 h-3" />, "Poll", onPoll, disablePoll)}
    </div>
  );
}

/* ─── Nation Picker — autocomplete across all nations, multi-select up to 2 ─── */
function NationPicker({ selected, onToggle, delayFocus }: { selected: string[]; onToggle: (id: string) => void; delayFocus?: boolean }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), delayFocus ? 280 : 0);
    return () => clearTimeout(t);
  }, [delayFocus]);

  const allResults = query.length >= 1
    ? nations.filter((n) => n.name.toLowerCase().includes(query.toLowerCase())).slice(0, 10)
    : nations.slice(0, 10);
  const listItems = allResults.filter((n) => !selected.includes(n.id));

  return (
    <div className="flex flex-col gap-3">
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selected.map((id) => {
            const n = nations.find((x) => x.id === id);
            if (!n) return null;
            return (
              <span key={id} className="flex items-center gap-1.5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-full pl-1.5 pr-2 py-1 text-[12px] font-semibold text-red-700 dark:text-red-400">
                <img src={n.logo} alt="" className="w-4 h-4 rounded-full object-cover flex-shrink-0" />
                {n.name}
                <button type="button" onClick={() => onToggle(id)} className="ml-0.5 flex-shrink-0">
                  <XCircleIcon className="w-3.5 h-3.5 text-red-400 hover:text-red-700" />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {selected.length < 2 ? (
        <div className="flex flex-col gap-1">
          <input
            ref={inputRef}
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search nations…"
            className="w-full px-3 py-2 text-[13px] rounded-xl border border-neutral-200 dark:border-neutral-700 outline-none focus:border-red-400 bg-white dark:bg-neutral-900 dark:text-white"
          />
          <div className="flex flex-col gap-0.5 max-h-[260px] overflow-y-auto mt-1">
            {listItems.length > 0 ? listItems.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => { onToggle(n.id); setQuery(""); }}
                className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 text-left transition-colors"
              >
                <img src={n.logo} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-neutral-900 dark:text-white truncate">{n.name}</p>
                  <p className="text-[10px] text-neutral-400">{n.league}</p>
                </div>
                {joinedNations.some((j) => j.id === n.id) && (
                  <span className="text-[9px] font-bold text-red-500 uppercase tracking-wide flex-shrink-0">Joined</span>
                )}
              </button>
            )) : (
              <p className="text-[12px] text-neutral-400 px-3 py-2">No nations found</p>
            )}
          </div>
        </div>
      ) : (
        <p className="text-[12px] text-neutral-400 text-center py-3">
          Max 2 nations selected. Tap a chip above to remove one.
        </p>
      )}
    </div>
  );
}

/* ─── Tag User Panel — inline list, no absolute dropdown ─── */
function TagUserPanel({ tags, onAdd, onRemove, delayFocus }: { tags: string[]; onAdd: (name: string) => void; onRemove: (name: string) => void; delayFocus?: boolean }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), delayFocus ? 280 : 0);
    return () => clearTimeout(t);
  }, [delayFocus]);

  const matches = query.length >= 1
    ? MOCK_USERS.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()))
    : MOCK_USERS;

  return (
    <div className="flex flex-col gap-2">
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-400 rounded-full px-2.5 py-1 text-[11px] font-medium">
              @{t}
              <button type="button" onClick={() => onRemove(t)} className="ml-0.5">
                <XCircleIcon className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
      <input
        ref={inputRef}
        type="text"
        autoComplete="off"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="@username"
        className="w-full px-3 py-2 text-[13px] rounded-xl border border-neutral-200 dark:border-neutral-700 outline-none focus:border-red-400 bg-white dark:bg-neutral-900 dark:text-white"
      />
      <div className="flex flex-col gap-0.5 max-h-[260px] overflow-y-auto">
        {matches.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => { onAdd(u.name); setQuery(""); }}
            disabled={tags.includes(u.name)}
            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 text-left transition-colors disabled:opacity-40"
          >
            <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
            <span className="text-[13px] font-medium text-neutral-800 dark:text-neutral-200">{u.name}</span>
            {tags.includes(u.name) && <i className="fa-solid fa-circle-check text-blue-500 ml-auto text-[14px]" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Location Panel — inline list, no absolute dropdown ─── */
function LocationPanel({ location, onChange, delayFocus }: { location: string; onChange: (v: string) => void; delayFocus?: boolean }) {
  const [query, setQuery] = useState(location);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), delayFocus ? 280 : 0);
    return () => clearTimeout(t);
  }, [delayFocus]);

  const suggestions = query.length >= 1
    ? CITY_SUGGESTIONS.filter((c) => c.toLowerCase().includes(query.toLowerCase()))
    : CITY_SUGGESTIONS.slice(0, 6);

  const detectLocation = () => {
    if (!navigator.geolocation) { onChange("Location unavailable"); return; }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      () => { const loc = "Raleigh, NC"; onChange(loc); setQuery(loc); setLoading(false); },
      () => { setLoading(false); },
      { timeout: 6000 },
    );
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <button type="button" onClick={detectLocation}
          className="flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-700">
          <MapPinIcon className="w-3 h-3" />
          {loading ? "Detecting…" : "Use my location"}
        </button>
      </div>
      <input
        ref={inputRef}
        type="text"
        autoComplete="off"
        value={query}
        onChange={(e) => { setQuery(e.target.value); onChange(e.target.value); }}
        placeholder="Enter a city or venue…"
        className="w-full px-3 py-2 text-[13px] rounded-xl border border-neutral-200 dark:border-neutral-700 outline-none focus:border-red-400 bg-white dark:bg-neutral-900 dark:text-white"
      />
      {suggestions.length > 0 && (
        <div className="flex flex-col gap-0.5 max-h-[260px] overflow-y-auto">
          {suggestions.map((s) => (
            <button key={s} type="button"
              onClick={() => { onChange(s); setQuery(s); }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 text-left text-[13px] text-neutral-700 dark:text-neutral-300 transition-colors">
              <MapPinIcon className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Game Picker Panel ─── */
function GamePickerPanel({ selectedId, onSelect, delayFocus }: { selectedId: string; onSelect: (id: string, name: string) => void; delayFocus?: boolean }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), delayFocus ? 280 : 0);
    return () => clearTimeout(t);
  }, [delayFocus]);

  const all = getAllGames();
  const filtered = query.length >= 1
    ? all.filter((g) => {
        const name = `${g.homeTeam.abbreviation} vs ${g.awayTeam.abbreviation}`;
        const full = `${g.homeTeam.name} ${g.awayTeam.name} ${name} ${g.league}`;
        return full.toLowerCase().includes(query.toLowerCase());
      })
    : all;

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        type="text"
        autoComplete="off"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search games…"
        data-testid="input-game-search"
        className="w-full px-3 py-2 text-[13px] rounded-xl border border-neutral-200 dark:border-neutral-700 outline-none focus:border-red-400 bg-white dark:bg-neutral-900 dark:text-white"
      />
      <div className="flex flex-col gap-1.5 max-h-[280px] overflow-y-auto">
        {filtered.length > 0 ? filtered.map((g) => {
          const name = `${g.homeTeam.abbreviation} vs ${g.awayTeam.abbreviation}`;
          const selected = selectedId === g.id;
          return (
            <button key={g.id} type="button" onClick={() => onSelect(g.id, name)}
              className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors text-left ${
                selected ? "bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-800" : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700"
              }`}>
              <div className="flex -space-x-1 flex-shrink-0">
                <img src={g.homeTeam.logo} alt="" className="w-6 h-6 rounded-full border border-white dark:border-neutral-700 object-contain bg-neutral-100 dark:bg-neutral-700" />
                <img src={g.awayTeam.logo} alt="" className="w-6 h-6 rounded-full border border-white dark:border-neutral-700 object-contain bg-neutral-100 dark:bg-neutral-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-neutral-900 dark:text-white truncate">{name}</p>
                <p className="text-[10px] text-neutral-400">{g.statusDetail} · {g.league}</p>
              </div>
              {g.status === "LIVE" && <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
              {selected && <i className="fa-solid fa-circle-check text-red-600 text-[16px] flex-shrink-0" />}
            </button>
          );
        }) : (
          <p className="text-[12px] text-neutral-400 px-3 py-2">No games found</p>
        )}
      </div>
    </div>
  );
}

/* ─── Media Picker ─── */
function MediaPicker({ media, onSet, onRemove }: { media: { url: string; type: "image" | "video" } | null; onSet: (url: string, type: "image" | "video") => void; onRemove: () => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onSet(url, "image");
  };

  return (
    <div className="flex flex-col gap-3">
      {media ? (
        <div className="relative rounded-xl overflow-hidden">
          <img src={media.url} alt="preview" className="w-full max-h-[240px] object-cover rounded-xl" />
          <button type="button" onClick={onRemove}
            className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-black/60 rounded-full text-white hover:bg-black/80 transition-colors">
            <XIcon className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => fileRef.current?.click()}
          className="flex flex-col items-center justify-center gap-2 w-full py-8 rounded-xl border-2 border-dashed border-neutral-200 dark:border-neutral-700 hover:border-red-300 hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-colors text-neutral-400 hover:text-red-400">
          <ImageIcon className="w-6 h-6" />
          <span className="text-[13px] font-medium">Click to upload a photo</span>
        </button>
      )}
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  );
}

/* ─── Poll options panel ─── */
function PollOptionsPanel({
  options,
  onChange,
}: {
  options: string[];
  onChange: (opts: string[]) => void;
}) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (options.length === 0) {
      onChange(["", ""]);
    }
  }, []);

  const updateOption = (idx: number, val: string) => {
    const next = [...options];
    next[idx] = val;
    onChange(next);
  };

  const addOption = () => {
    if (options.length < 4) {
      const next = [...options, ""];
      onChange(next);
      setTimeout(() => inputRefs.current[next.length - 1]?.focus(), 50);
    }
  };

  const removeOption = (idx: number) => {
    if (options.length <= 2) return;
    onChange(options.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400">
        Add 2–4 options for your poll. Fans will vote after you post.
      </p>
      {options.map((opt, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <input
            ref={(el) => { inputRefs.current[idx] = el; }}
            type="text"
            value={opt}
            onChange={(e) => updateOption(idx, e.target.value)}
            placeholder={`Option ${idx + 1}`}
            maxLength={80}
            data-testid={`input-poll-option-${idx}`}
            className="flex-1 px-3 py-2.5 text-[13px] rounded-full border border-neutral-200 dark:border-neutral-700 outline-none focus:border-red-400 bg-white dark:bg-neutral-900 dark:text-white"
          />
          {options.length > 2 && (
            <button
              type="button"
              onClick={() => removeOption(idx)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 hover:text-red-500 transition-colors"
              data-testid={`button-remove-poll-option-${idx}`}
            >
              <Trash2Icon className="w-4 h-4" />
            </button>
          )}
        </div>
      ))}
      {options.length < 4 && (
        <button
          type="button"
          onClick={addOption}
          className="flex items-center gap-2 px-3 py-2 text-[13px] font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
          data-testid="button-add-poll-option"
        >
          <PlusIcon className="w-4 h-4" />
          Add option
        </button>
      )}
    </div>
  );
}

/* ─── Composer body (shared between mobile sheet and desktop modal) ─── */
function ComposerBody({
  variant, parentPost, parentComment, onClose,
}: {
  variant: ComposerVariant;
  parentPost?: ComposerParentPost;
  parentComment?: ComposerParentComment;
  onClose: () => void;
}) {
  const { user } = useUser();
  const [text, setText] = useState("");
  const [selectedNations, setSelectedNations] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [gameId, setGameId] = useState("");
  const [gameName, setGameName] = useState("");
  const [media, setMedia] = useState<{ url: string; type: "image" | "video" } | null>(null);
  const [pollOptions, setPollOptions] = useState<string[]>([]);
  const [openPanel, setOpenPanel] = useState<PanelKey | null>(null);
  const [panelClosing, setPanelClosing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!openPanel) {
      const t = setTimeout(() => textareaRef.current?.focus(), 280);
      return () => clearTimeout(t);
    }
  }, [openPanel]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const [panelSnapshot, setPanelSnapshot] = useState<{
    nations: string[]; tags: string[]; location: string; gameId: string; gameName: string;
    media: { url: string; type: "image" | "video" } | null; pollOptions: string[];
  } | null>(null);

  const closePanel = () => {
    setPanelClosing(true);
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenPanel(null);
      setPanelClosing(false);
      closeTimerRef.current = null;
    }, 260);
  };

  const togglePanel = (panel: PanelKey) => {
    if (openPanel === panel) {
      setPanelSnapshot(null);
      closePanel();
      return;
    }
    setPanelSnapshot({ nations: [...selectedNations], tags: [...tags], location, gameId, gameName, media, pollOptions: [...pollOptions] });
    setPanelClosing(false);
    setOpenPanel(panel);
  };

  const confirmPanel = () => {
    setPanelSnapshot(null);
    closePanel();
  };

  const cancelPanel = () => {
    if (panelSnapshot) {
      setSelectedNations(panelSnapshot.nations);
      setTags(panelSnapshot.tags);
      setLocation(panelSnapshot.location);
      setGameId(panelSnapshot.gameId);
      setGameName(panelSnapshot.gameName);
      setMedia(panelSnapshot.media);
      setPollOptions(panelSnapshot.pollOptions);
      setPanelSnapshot(null);
    }
    closePanel();
  };

  const toggleNation = (id: string) => {
    setSelectedNations((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return prev;
      return [...prev, id];
    });
  };

  const hasPoll = pollOptions.filter((o) => o.trim()).length >= 2;

  const handleSubmit = () => {
    if (!text.trim() && !media && !hasPoll) return;
    const id = `user-post-${Date.now()}`;
    const validPollOptions = pollOptions.filter((o) => o.trim());
    const post: NewPost = {
      id, variant,
      text: text.trim(),
      image: media?.type === "image" ? media.url : undefined,
      video: media?.type === "video" ? media.url : undefined,
      nation: selectedNations[0],
      nationName: selectedNations.length
        ? nations.find((n) => n.id === selectedNations[0])?.name
        : undefined,
      game: gameId || undefined, gameName: gameName || undefined,
      location: location || undefined, tags,
      parentPostId: parentPost?.id,
      parentCommentId: parentComment?.id,
      avatar: user.avatar, name: user.name, time: "Just now",
      community: selectedNations.length
        ? (nations.find((n) => n.id === selectedNations[0])?.name ?? "Fan Budi")
        : "Fan Budi",
      likes: 0, comments: 0, shares: 0, commentsList: [],
      poll: validPollOptions.length >= 2
        ? {
            options: validPollOptions.map((label) => ({ label: label.trim(), votes: 0 })),
            totalVotes: 0,
          }
        : undefined,
    };
    if (variant === "create") addPost(post);
    else if (parentPost) addComment(parentPost.id, post);
    setSubmitted(true);
    setTimeout(onClose, 600);
  };

  const title =
    variant === "create" ? "Create Post" :
    variant === "comment" ? `Comment on ${parentPost?.author ?? "Post"}` :
    `Reply to ${parentComment?.author ?? "Comment"}`;

  const placeholder =
    variant === "create" ? "What's on your mind?" :
    variant === "comment" ? "Write a comment…" :
    `Reply to ${parentComment?.author ?? "this comment"}…`;

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-10 px-6">
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
          <i className="fa-solid fa-check text-green-600 text-[18px]" />
        </div>
        <p className="text-[14px] font-bold text-neutral-800 dark:text-white">
          {variant === "create" ? "Post shared!" : variant === "comment" ? "Comment added!" : "Reply posted!"}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-0 flex-1 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0">
        {(openPanel && !panelClosing) ? (
          <button type="button"
            onClick={cancelPanel}
            data-testid="button-panel-back"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            <ArrowLeftIcon className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
          </button>
        ) : (
          <div className="w-8" />
        )}
        <span className="text-[15px] font-bold text-neutral-900 dark:text-white">
          {(openPanel && !panelClosing) ? PANEL_LABELS[openPanel] : title}
        </span>
        {(!openPanel || panelClosing) ? (
          <button type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            <XIcon className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
          </button>
        ) : (
          <div className="w-8" />
        )}
      </div>

      {/* Body — switches between composer view and panel view with slide transitions */}
      <div className="relative flex-1 min-h-[350px] overflow-hidden">
        {/* Composer view — slides out left when panel opens, slides back in from left when closing */}
        <div
          className="absolute inset-0 flex flex-col px-4 py-3 overflow-y-auto transition-transform duration-[260ms] ease-in-out"
          style={{ transform: (openPanel && !panelClosing) ? "translateX(-100%)" : "translateX(0)" }}
        >
          {variant === "comment" && parentPost && (
            <div className="flex items-start gap-3 p-3 mb-2 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
              <img src={parentPost.avatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-neutral-500 mb-0.5">{parentPost.author} · {parentPost.community}</p>
                <p className="text-[12px] text-neutral-700 dark:text-neutral-300 line-clamp-2">{parentPost.text}</p>
              </div>
            </div>
          )}
          {variant === "reply" && parentComment && (
            <div className="flex items-start gap-3 p-3 mb-2 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
              <img src={parentComment.avatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-neutral-500 mb-0.5">Replying to {parentComment.author}</p>
                <p className="text-[12px] text-neutral-700 dark:text-neutral-300 line-clamp-2">{parentComment.text}</p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2.5 mb-1">
            <Avatar className="w-9 h-9 flex-shrink-0">
              <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
              <AvatarFallback className="text-xs">{user.name.slice(0,2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-[14px] font-bold text-neutral-900 dark:text-white">{user.name}</p>
              {selectedNations.length > 0 && (
                <p className="text-[11px] text-neutral-400">
                  Posting to {selectedNations.map((id) => nations.find((n) => n.id === id)?.name).filter(Boolean).join(", ")}
                </p>
              )}
            </div>
          </div>

          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            rows={3}
            className="w-full resize-none text-[15px] text-neutral-900 dark:text-white placeholder-neutral-400 outline-none bg-transparent leading-relaxed"
          />

          <div className="mt-auto flex flex-col gap-2">
            {hasPoll && (
              <div className="flex flex-col gap-1.5 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wide">Poll</span>
                  <button type="button" onClick={() => setPollOptions([])} className="text-[11px] text-red-500 hover:text-red-700 font-medium">Remove</button>
                </div>
                {pollOptions.filter((o) => o.trim()).map((opt, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
                    <span className="text-[13px] text-neutral-700 dark:text-neutral-300">{opt}</span>
                  </div>
                ))}
              </div>
            )}

            {media && (
              <div className="relative rounded-xl overflow-hidden">
                <img src={media.url} alt="preview" className="w-full max-h-[200px] object-cover rounded-xl" />
                <button type="button" onClick={() => setMedia(null)}
                  className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-black/60 rounded-full text-white hover:bg-black/80">
                  <XIcon className="w-4 h-4" />
                </button>
              </div>
            )}

            {(tags.length > 0 || location || gameName || selectedNations.length > 0) && (
              <div className="flex flex-wrap gap-1.5">
                {selectedNations.map((id) => {
                  const n = nations.find((x) => x.id === id);
                  return n ? (
                    <span key={id} className="flex items-center gap-1 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-400 rounded-full px-2.5 py-1 text-[11px] font-medium">
                      <i className="fa-solid fa-users text-[9px]" />
                      {n.name}
                      <button type="button" onClick={() => toggleNation(id)}><XCircleIcon className="w-3 h-3" /></button>
                    </span>
                  ) : null;
                })}
                {tags.map((t) => (
                  <span key={t} className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-400 rounded-full px-2.5 py-1 text-[11px] font-medium">
                    @{t}
                    <button type="button" onClick={() => setTags((p) => p.filter((x) => x !== t))}><XCircleIcon className="w-3 h-3" /></button>
                  </span>
                ))}
                {location && (
                  <span className="flex items-center gap-1 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 text-green-700 dark:text-green-400 rounded-full px-2.5 py-1 text-[11px] font-medium">
                    <MapPinIcon className="w-3 h-3" />{location}
                    <button type="button" onClick={() => setLocation("")}><XCircleIcon className="w-3 h-3" /></button>
                  </span>
                )}
                {gameName && (
                  <span className="flex items-center gap-1 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-400 rounded-full px-2.5 py-1 text-[11px] font-medium">
                    <TvIcon className="w-3 h-3" />{gameName}
                    <button type="button" onClick={() => { setGameId(""); setGameName(""); }}><XCircleIcon className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Panel view — slides in from right when panel opens, slides out to right when closing */}
        <div
          className="absolute inset-0 flex flex-col transition-transform duration-[260ms] ease-in-out"
          style={{ transform: (openPanel && !panelClosing) ? "translateX(0)" : "translateX(100%)" }}
        >
        {openPanel !== null && (
          <>
            <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4">
              {openPanel === "nations" && (
                <NationPicker selected={selectedNations} onToggle={toggleNation} delayFocus />
              )}
              {openPanel === "tag" && (
                <TagUserPanel
                  tags={tags}
                  onAdd={(n) => setTags((p) => p.includes(n) ? p : [...p, n])}
                  onRemove={(n) => setTags((p) => p.filter((x) => x !== n))}
                  delayFocus
                />
              )}
              {openPanel === "location" && (
                <LocationPanel location={location} onChange={setLocation} delayFocus />
              )}
              {openPanel === "game" && (
                <GamePickerPanel selectedId={gameId} onSelect={(id, name) => { setGameId(id); setGameName(name); }} delayFocus />
              )}
              {openPanel === "media" && (
                <MediaPicker media={media} onSet={(url, type) => setMedia({ url, type })} onRemove={() => setMedia(null)} />
              )}
              {openPanel === "poll" && (
                <PollOptionsPanel options={pollOptions} onChange={setPollOptions} />
              )}
            </div>

            <div className="flex-shrink-0 border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 flex items-center gap-2 bg-white dark:bg-neutral-950">
              <button
                type="button"
                onClick={cancelPanel}
                data-testid="button-panel-cancel"
                className="flex-1 px-4 py-2 text-[13px] font-bold text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmPanel}
                data-testid="button-panel-add"
                className="flex-1 px-4 py-2 text-[13px] font-bold text-white bg-red-600 rounded-full hover:bg-red-700 transition-colors"
              >
                Add
              </button>
            </div>
          </>
        )}
        </div>
      </div>

      {/* Bottom toolbar + submit — hidden while any panel is active or transitioning */}
      {openPanel === null && (
      <div className="flex-shrink-0 border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 flex items-center justify-between gap-3 bg-white dark:bg-neutral-950">
        <ComposerToolbar
          onNation={() => togglePanel("nations")}
          onTag={() => togglePanel("tag")}
          onLocation={() => togglePanel("location")}
          onGame={() => togglePanel("game")}
          onMedia={() => togglePanel("media")}
          onPoll={() => togglePanel("poll")}
          hasNation={selectedNations.length > 0}
          hasTag={tags.length > 0}
          hasLocation={!!location}
          hasGame={!!gameId}
          hasMedia={!!media}
          hasPoll={hasPoll}
          showPoll={variant === "create"}
          activePanel={openPanel}
          disableMedia={hasPoll}
          disablePoll={!!media}
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!text.trim() && !media && !hasPoll}
          className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[13px] font-bold rounded-full transition-colors"
        >
          <SendIcon className="w-3.5 h-3.5" />
          {variant === "create" ? "Post" : variant === "comment" ? "Comment" : "Reply"}
        </button>
      </div>
      )}
    </div>
  );
}

/* ─── Mobile bottom sheet ─── */
function MobileBottomSheet({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex flex-col justify-end">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-neutral-950 rounded-t-3xl flex flex-col z-10 max-h-[92dvh]"
        style={{ animation: "slideUp 0.28s cubic-bezier(0.32,0.72,0,1)" }}>
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-9 h-1 rounded-full bg-neutral-300" />
        </div>
        {children}
      </div>
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

/* ─── Desktop modal ─── */
function DesktopModal({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white dark:bg-neutral-950 rounded-2xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden"
        style={{ maxHeight: "88vh", animation: "fadeScale 0.2s ease-out" }}>
        {children}
      </div>
      <style>{`
        @keyframes fadeScale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

/* ─── Inline composer (for comments/replies in feed) ─── */
export function InlineComposer({
  variant, parentPost, parentComment,
}: {
  variant: "comment" | "reply";
  parentPost?: ComposerParentPost;
  parentComment?: ComposerParentComment;
}) {
  const { user } = useUser();
  const [expanded, setExpanded] = useState(false);
  const [text, setText] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [gameId, setGameId] = useState("");
  const [gameName, setGameName] = useState("");
  const [media, setMedia] = useState<{ url: string; type: "image" | "video" } | null>(null);
  const [openPanel, setOpenPanel] = useState<"tag" | "location" | "game" | "media" | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const togglePanel = (panel: typeof openPanel) => setOpenPanel((prev) => (prev === panel ? null : panel));

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMedia({ url, type: file.type.startsWith("video") ? "video" : "image" });
    setOpenPanel(null);
  };

  const handleSubmit = useCallback(() => {
    if (!text.trim() && !media) return;
    const id = `user-comment-${Date.now()}`;
    const post: NewPost = {
      id, variant, text: text.trim(),
      image: media?.type === "image" ? media.url : undefined,
      video: media?.type === "video" ? media.url : undefined,
      game: gameId || undefined, gameName: gameName || undefined,
      location: location || undefined, tags,
      parentPostId: parentPost?.id,
      avatar: user.avatar, name: user.name, time: "Just now",
      community: parentPost?.community ?? "Fan Budi",
      likes: 0, comments: 0, shares: 0, commentsList: [],
    };
    if (parentPost) addComment(parentPost.id, post);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false); setText(""); setMedia(null);
      setTags([]); setLocation(""); setGameId(""); setGameName("");
      setExpanded(false); setOpenPanel(null);
    }, 1500);
  }, [text, media, gameId, gameName, location, tags, parentPost, variant]);

  const placeholder = variant === "comment"
    ? `Comment on ${parentPost?.author ?? "this post"}…`
    : `Reply to ${parentComment?.author ?? "this comment"}…`;

  return (
    <div className="flex items-start gap-2.5 w-full">
      <Avatar className="w-8 h-8 flex-shrink-0 mt-0.5">
        <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
        <AvatarFallback className="text-xs">{user.name.slice(0,2).toUpperCase()}</AvatarFallback>
      </Avatar>

      <div className="flex-1 flex flex-col gap-2">
        <div className={`flex flex-col border rounded-2xl transition-all overflow-visible ${expanded ? "border-red-300 shadow-sm" : "border-neutral-200 dark:border-neutral-700"}`}>
          {submitted ? (
            <div className="flex items-center gap-2 px-3 py-2.5">
              <i className="fa-solid fa-check text-green-500 text-[13px]" />
              <span className="text-[13px] text-green-600 font-medium">
                {variant === "comment" ? "Comment added!" : "Reply posted!"}
              </span>
            </div>
          ) : (
            <>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onFocus={() => setExpanded(true)}
                placeholder={placeholder}
                rows={expanded && !openPanel ? 3 : 1}
                className="px-3 py-2.5 text-[13px] text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 outline-none resize-none bg-transparent leading-relaxed"
              />

              {expanded && (
                <>
                  {/* Active panel — takes main focus, inline (no absolute) */}
                  {openPanel !== null && (
                    <div className="px-3 pb-3 border-t border-neutral-100 dark:border-neutral-800 pt-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                          {openPanel === "tag" ? "Tag a Fan" : openPanel === "location" ? "Location" : openPanel === "game" ? "Tag a Game" : "Photo / Video"}
                        </p>
                        <button type="button" onClick={() => setOpenPanel(null)}
                          className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                          <XIcon className="w-3.5 h-3.5 text-neutral-500" />
                        </button>
                      </div>
                      {openPanel === "tag" && (
                        <TagUserPanel
                          tags={tags}
                          onAdd={(n) => setTags((p) => p.includes(n) ? p : [...p, n])}
                          onRemove={(n) => setTags((p) => p.filter((x) => x !== n))}
                        />
                      )}
                      {openPanel === "location" && (
                        <LocationPanel location={location} onChange={setLocation} />
                      )}
                      {openPanel === "game" && (
                        <GamePickerPanel selectedId={gameId} onSelect={(id, name) => { setGameId(id); setGameName(name); setOpenPanel(null); }} />
                      )}
                    </div>
                  )}

                  {/* Metadata pills — shown when no active panel */}
                  {!openPanel && (tags.length > 0 || location || gameName) && (
                    <div className="flex flex-wrap gap-1.5 px-3 pb-2">
                      {tags.map((t) => (
                        <span key={t} className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-400 rounded-full px-2 py-0.5 text-[10px] font-medium">
                          @{t}
                          <button type="button" onClick={() => setTags((p) => p.filter((x) => x !== t))}><XCircleIcon className="w-2.5 h-2.5" /></button>
                        </span>
                      ))}
                      {location && (
                        <span className="flex items-center gap-1 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 text-green-700 dark:text-green-400 rounded-full px-2 py-0.5 text-[10px] font-medium">
                          <MapPinIcon className="w-2.5 h-2.5" />{location}
                          <button type="button" onClick={() => setLocation("")}><XCircleIcon className="w-2.5 h-2.5" /></button>
                        </span>
                      )}
                      {gameName && (
                        <span className="flex items-center gap-1 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-400 rounded-full px-2 py-0.5 text-[10px] font-medium">
                          <TvIcon className="w-2.5 h-2.5" />{gameName}
                          <button type="button" onClick={() => { setGameId(""); setGameName(""); }}><XCircleIcon className="w-2.5 h-2.5" /></button>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Media preview */}
                  {media && !openPanel && (
                    <div className="relative px-3 pb-2">
                      {media.type === "video"
                        ? <video src={media.url} className="w-full max-h-[160px] object-cover rounded-xl" controls />
                        : <img src={media.url} alt="preview" className="w-full max-h-[160px] object-cover rounded-xl" />
                      }
                      <button type="button" onClick={() => setMedia(null)}
                        className="absolute top-3 right-4 w-6 h-6 flex items-center justify-center bg-black/60 rounded-full text-white">
                        <XIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Toolbar */}
                  <div className="flex items-center justify-between px-3 pb-2.5 gap-2 border-t border-neutral-100 dark:border-neutral-800 pt-2">
                    <div className="flex items-center gap-1">
                      <button type="button" title="Tag" onClick={() => togglePanel("tag")}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${
                          openPanel === "tag" ? "bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200"
                          : tags.length > 0 ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"
                        }`}>
                        <TagIcon className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" title="Location" onClick={() => togglePanel("location")}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${
                          openPanel === "location" ? "bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200"
                          : location ? "bg-green-100 dark:bg-green-900/30 text-green-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"
                        }`}>
                        <MapPinIcon className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" title="Tag Game" onClick={() => togglePanel("game")}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${
                          openPanel === "game" ? "bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200"
                          : gameId ? "bg-red-100 dark:bg-red-900/30 text-red-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"
                        }`}>
                        <TvIcon className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" title="Add media" onClick={() => fileRef.current?.click()}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${media ? "bg-purple-100 dark:bg-purple-900/30 text-purple-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"}`}>
                        <ImageIcon className="w-3.5 h-3.5" />
                      </button>
                      <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={handleFile} />
                    </div>
                    <button type="button" onClick={handleSubmit}
                      disabled={!text.trim() && !media}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white text-[12px] font-bold rounded-full transition-colors">
                      <SendIcon className="w-3 h-3" />
                      {variant === "comment" ? "Comment" : "Reply"}
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Main export: PostComposer ─── */
export function PostComposer({
  variant, onClose, parentPost, parentComment,
}: PostComposerProps) {
  const body = (
    <ComposerBody
      variant={variant}
      parentPost={parentPost}
      parentComment={parentComment}
      onClose={onClose}
    />
  );

  return (
    <>
      <div className="lg:hidden">
        <MobileBottomSheet onClose={onClose}>{body}</MobileBottomSheet>
      </div>
      <div className="hidden lg:block">
        <DesktopModal onClose={onClose}>{body}</DesktopModal>
      </div>
    </>
  );
}
