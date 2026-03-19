import { useState, useRef, useEffect, useCallback } from "react";
import { XIcon, ImageIcon, MapPinIcon, TagIcon, TvIcon, ChevronDownIcon, ChevronUpIcon, XCircleIcon, SendIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAllGames, FlatGame } from "@/data/games";
import { nations } from "@/data/nations";
import { addPost, addComment, NewPost } from "@/store/feedStore";

const JOINED_NATION_IDS = ["caniac-nation", "wolfpack-football-nation", "duke-basketball-nation"];
const joinedNations = nations.filter((n) => JOINED_NATION_IDS.includes(n.id));

const MOCK_USERS = [
  { id: "u1", name: "Aiden Garcia", avatar: "/figmaAssets/image-33.png" },
  { id: "u2", name: "Isabella Davis", avatar: "/figmaAssets/image-7.png" },
  { id: "u3", name: "Liam Johnson", avatar: "/figmaAssets/image-14.png" },
  { id: "u4", name: "Ryan Walker", avatar: "/figmaAssets/image-3.png" },
  { id: "u5", name: "Emma Roberts", avatar: "/figmaAssets/image-5.png" },
  { id: "u6", name: "Samuel Parker", avatar: "/figmaAssets/image-6.png" },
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

const ME_AVATAR = "/figmaAssets/image-3.png";
const ME_NAME = "You";

function ComposerToolbar({
  onNation, onTag, onLocation, onGame, onMedia,
  hasNation, hasTag, hasLocation, hasGame, hasMedia,
}: {
  onNation: () => void; onTag: () => void; onLocation: () => void;
  onGame: () => void; onMedia: () => void;
  hasNation: boolean; hasTag: boolean; hasLocation: boolean;
  hasGame: boolean; hasMedia: boolean;
}) {
  const btn = (active: boolean, icon: React.ReactNode, label: string, onClick: () => void) => (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors border ${
        active
          ? "bg-red-50 border-red-200 text-red-600"
          : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700"
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {btn(hasNation, <i className="fa-solid fa-users text-[10px]" />, "Nation", onNation)}
      {btn(hasTag, <TagIcon className="w-3 h-3" />, "Tag", onTag)}
      {btn(hasLocation, <MapPinIcon className="w-3 h-3" />, "Location", onLocation)}
      {btn(hasGame, <TvIcon className="w-3 h-3" />, "Game", onGame)}
      {btn(hasMedia, <ImageIcon className="w-3 h-3" />, "Media", onMedia)}
    </div>
  );
}

/* ─── Nation Picker Panel ─── */
function NationPicker({ selected, onToggle }: { selected: string[]; onToggle: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Post to Nation</p>
      <div className="flex flex-col gap-1">
        {joinedNations.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => onToggle(n.id)}
            className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors text-left ${
              selected.includes(n.id)
                ? "bg-red-50 border-red-300"
                : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700"
            }`}
          >
            <img src={n.logo} alt={n.name} className="w-8 h-8 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold text-neutral-900 dark:text-white truncate">{n.name}</p>
              <p className="text-[10px] text-neutral-400">{n.league}</p>
            </div>
            {selected.includes(n.id) && <i className="fa-solid fa-circle-check text-red-600 text-[16px]" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Tag User Panel ─── */
function TagUserPanel({ tags, onAdd, onRemove }: { tags: string[]; onAdd: (name: string) => void; onRemove: (name: string) => void }) {
  const [query, setQuery] = useState("");
  const matches = query.length >= 1 ? MOCK_USERS.filter((u) => u.name.toLowerCase().includes(query.toLowerCase())) : [];

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Tag a Fan</p>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="@username"
          className="w-full px-3 py-2 text-[13px] rounded-xl border border-neutral-200 dark:border-neutral-700 outline-none focus:border-red-400 bg-white dark:bg-neutral-900 dark:text-white"
        />
        {matches.length > 0 && (
          <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl shadow-lg overflow-hidden">
            {matches.map((u) => (
              <button key={u.id} type="button"
                onClick={() => { onAdd(u.name); setQuery(""); }}
                className="flex items-center gap-2 w-full px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-left">
                <img src={u.avatar} alt={u.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="text-[13px] font-medium text-neutral-800">{u.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-full px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-300">
              @{t}
              <button type="button" onClick={() => onRemove(t)} className="ml-0.5 text-neutral-400 hover:text-neutral-700">
                <XCircleIcon className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Location Panel ─── */
function LocationPanel({ location, onChange }: { location: string; onChange: (v: string) => void }) {
  const [query, setQuery] = useState(location);
  const [loading, setLoading] = useState(false);
  const suggestions = query.length >= 1
    ? CITY_SUGGESTIONS.filter((c) => c.toLowerCase().includes(query.toLowerCase()))
    : CITY_SUGGESTIONS.slice(0, 5);

  const detectLocation = () => {
    if (!navigator.geolocation) { onChange("Location unavailable"); return; }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      () => { const loc = "Raleigh, NC"; onChange(loc); setQuery(loc); setLoading(false); },
      () => { onChange(""); setLoading(false); },
      { timeout: 6000 }
    );
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Location</p>
        <button type="button" onClick={detectLocation}
          className="flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-700">
          <MapPinIcon className="w-3 h-3" />
          {loading ? "Detecting…" : "Use my location"}
        </button>
      </div>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); onChange(e.target.value); }}
          placeholder="Enter a city or venue…"
          className="w-full px-3 py-2 text-[13px] rounded-xl border border-neutral-200 dark:border-neutral-700 outline-none focus:border-red-400 bg-white dark:bg-neutral-900 dark:text-white"
        />
        {query.length > 0 && (
          <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl shadow-lg overflow-hidden max-h-[160px] overflow-y-auto">
            {suggestions.map((s) => (
              <button key={s} type="button"
                onClick={() => { onChange(s); setQuery(s); }}
                className="flex items-center gap-2 w-full px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-left text-[13px] text-neutral-700 dark:text-neutral-300">
                <MapPinIcon className="w-3 h-3 text-neutral-400 flex-shrink-0" />
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Game Picker Panel ─── */
function GamePickerPanel({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string, name: string) => void }) {
  const all = getAllGames();
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Tag a Game</p>
      <div className="flex flex-col gap-1.5 max-h-[200px] overflow-y-auto">
        {all.map((g) => {
          const name = `${g.homeTeam.abbreviation} vs ${g.awayTeam.abbreviation}`;
          const selected = selectedId === g.id;
          return (
            <button key={g.id} type="button" onClick={() => onSelect(g.id, name)}
              className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors text-left ${
                selected ? "bg-red-50 dark:bg-red-900/20 border-red-300" : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700"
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
        })}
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
    const type = file.type.startsWith("video") ? "video" : "image";
    onSet(url, type);
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Photo / Video</p>
      {media ? (
        <div className="relative rounded-xl overflow-hidden">
          {media.type === "video" ? (
            <video src={media.url} className="w-full max-h-[200px] object-cover rounded-xl" controls />
          ) : (
            <img src={media.url} alt="preview" className="w-full max-h-[200px] object-cover rounded-xl" />
          )}
          <button type="button" onClick={onRemove}
            className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-black/60 rounded-full text-white hover:bg-black/80 transition-colors">
            <XIcon className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => fileRef.current?.click()}
          className="flex flex-col items-center justify-center gap-2 w-full py-5 rounded-xl border-2 border-dashed border-neutral-200 dark:border-neutral-700 hover:border-red-300 hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-colors text-neutral-400 hover:text-red-400">
          <ImageIcon className="w-5 h-5" />
          <span className="text-[12px] font-medium">Click to upload photo or video</span>
        </button>
      )}
      <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={handleFile} />
    </div>
  );
}

/* ─── Composer body (shared between mobile sheet and desktop modal/inline) ─── */
function ComposerBody({
  variant, parentPost, parentComment, onClose,
}: {
  variant: ComposerVariant;
  parentPost?: ComposerParentPost;
  parentComment?: ComposerParentComment;
  onClose: () => void;
}) {
  const [text, setText] = useState("");
  const [selectedNations, setSelectedNations] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [gameId, setGameId] = useState("");
  const [gameName, setGameName] = useState("");
  const [media, setMedia] = useState<{ url: string; type: "image" | "video" } | null>(null);
  const [openPanel, setOpenPanel] = useState<"nations" | "tag" | "location" | "game" | "media" | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { textareaRef.current?.focus(); }, []);

  const togglePanel = (panel: typeof openPanel) => setOpenPanel((prev) => (prev === panel ? null : panel));

  const toggleNation = (id: string) => {
    setSelectedNations((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const handleSubmit = () => {
    if (!text.trim() && !media) return;
    const id = `user-post-${Date.now()}`;
    const post: NewPost = {
      id,
      variant,
      text: text.trim(),
      image: media?.type === "image" ? media.url : undefined,
      video: media?.type === "video" ? media.url : undefined,
      nation: selectedNations[0],
      nationName: selectedNations.length
        ? joinedNations.find((n) => n.id === selectedNations[0])?.name
        : undefined,
      game: gameId || undefined,
      gameName: gameName || undefined,
      location: location || undefined,
      tags,
      parentPostId: parentPost?.id,
      parentCommentId: parentComment?.id,
      avatar: ME_AVATAR,
      name: "You",
      time: "Just now",
      community: selectedNations.length
        ? (joinedNations.find((n) => n.id === selectedNations[0])?.name ?? "Fan Budi")
        : "Fan Budi",
      likes: 0,
      comments: 0,
      shares: 0,
      commentsList: [],
    };

    if (variant === "create") {
      addPost(post);
    } else if (variant === "comment" && parentPost) {
      addComment(parentPost.id, post);
    } else if (variant === "reply" && parentPost) {
      addComment(parentPost.id, post);
    }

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
        <p className="text-[14px] font-bold text-neutral-800">
          {variant === "create" ? "Post shared!" : variant === "comment" ? "Comment added!" : "Reply posted!"}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0">
        <span className="text-[15px] font-bold text-neutral-900 dark:text-white">{title}</span>
        <button type="button" onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
          <XIcon className="w-5 h-5 text-neutral-600" />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex flex-col gap-4 px-4 py-4 overflow-y-auto flex-1 min-h-0">

        {/* Parent context for comment/reply */}
        {variant === "comment" && parentPost && (
          <div className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
            <img src={parentPost.avatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-neutral-500 mb-0.5">{parentPost.author} · {parentPost.community}</p>
              <p className="text-[12px] text-neutral-700 dark:text-neutral-300 line-clamp-2">{parentPost.text}</p>
            </div>
          </div>
        )}
        {variant === "reply" && parentComment && (
          <div className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
            <img src={parentComment.avatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-neutral-500 mb-0.5">Replying to {parentComment.author}</p>
              <p className="text-[12px] text-neutral-700 dark:text-neutral-300 line-clamp-2">{parentComment.text}</p>
            </div>
          </div>
        )}

        {/* Author row */}
        <div className="flex items-center gap-2.5">
          <Avatar className="w-9 h-9 flex-shrink-0">
            <AvatarImage src={ME_AVATAR} alt="You" className="object-cover" />
            <AvatarFallback className="text-xs">ME</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-[14px] font-bold text-neutral-900 dark:text-white">You</p>
            {selectedNations.length > 0 && (
              <p className="text-[11px] text-neutral-400">
                Posting to {selectedNations.map((id) => joinedNations.find((n) => n.id === id)?.name).filter(Boolean).join(", ")}
              </p>
            )}
          </div>
        </div>

        {/* Text area */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className="w-full resize-none text-[15px] text-neutral-900 dark:text-white placeholder-neutral-400 outline-none bg-transparent leading-relaxed"
        />

        {/* Media preview */}
        {media && (
          <div className="relative rounded-xl overflow-hidden">
            {media.type === "video" ? (
              <video src={media.url} className="w-full max-h-[200px] object-cover rounded-xl" controls />
            ) : (
              <img src={media.url} alt="preview" className="w-full max-h-[200px] object-cover rounded-xl" />
            )}
            <button type="button" onClick={() => setMedia(null)}
              className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-black/60 rounded-full text-white hover:bg-black/80">
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Tags / metadata pills */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="flex items-center gap-1 bg-blue-50 border border-blue-100 text-blue-700 rounded-full px-2.5 py-1 text-[11px] font-medium">
              @{t}
              <button type="button" onClick={() => setTags((p) => p.filter((x) => x !== t))}>
                <XCircleIcon className="w-3 h-3" />
              </button>
            </span>
          ))}
          {location && (
            <span className="flex items-center gap-1 bg-green-50 border border-green-100 text-green-700 rounded-full px-2.5 py-1 text-[11px] font-medium">
              <MapPinIcon className="w-3 h-3" />
              {location}
              <button type="button" onClick={() => setLocation("")}><XCircleIcon className="w-3 h-3" /></button>
            </span>
          )}
          {gameName && (
            <span className="flex items-center gap-1 bg-red-50 border border-red-100 text-red-700 rounded-full px-2.5 py-1 text-[11px] font-medium">
              <TvIcon className="w-3 h-3" />
              {gameName}
              <button type="button" onClick={() => { setGameId(""); setGameName(""); }}><XCircleIcon className="w-3 h-3" /></button>
            </span>
          )}
        </div>

        {/* Expandable panels */}
        {openPanel === "nations" && <NationPicker selected={selectedNations} onToggle={toggleNation} />}
        {openPanel === "tag" && (
          <TagUserPanel tags={tags} onAdd={(n) => setTags((p) => p.includes(n) ? p : [...p, n])} onRemove={(n) => setTags((p) => p.filter((x) => x !== n))} />
        )}
        {openPanel === "location" && <LocationPanel location={location} onChange={setLocation} />}
        {openPanel === "game" && (
          <GamePickerPanel selectedId={gameId} onSelect={(id, name) => { setGameId(id); setGameName(name); setOpenPanel(null); }} />
        )}
        {openPanel === "media" && !media && (
          <MediaPicker media={media} onSet={(url, type) => { setMedia({ url, type }); setOpenPanel(null); }} onRemove={() => setMedia(null)} />
        )}
      </div>

      {/* Bottom toolbar + post button */}
      <div className="flex-shrink-0 border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 flex items-center justify-between gap-3 bg-white dark:bg-neutral-950">
        <ComposerToolbar
          onNation={() => togglePanel("nations")}
          onTag={() => togglePanel("tag")}
          onLocation={() => togglePanel("location")}
          onGame={() => togglePanel("game")}
          onMedia={() => { if (media) setMedia(null); else togglePanel("media"); }}
          hasNation={selectedNations.length > 0}
          hasTag={tags.length > 0}
          hasLocation={!!location}
          hasGame={!!gameId}
          hasMedia={!!media}
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!text.trim() && !media}
          className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[13px] font-bold rounded-full transition-colors"
        >
          <SendIcon className="w-3.5 h-3.5" />
          {variant === "create" ? "Post" : variant === "comment" ? "Comment" : "Reply"}
        </button>
      </div>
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
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      {/* Sheet */}
      <div className="relative bg-white dark:bg-neutral-950 rounded-t-3xl flex flex-col z-10 max-h-[92dvh]"
        style={{ animation: "slideUp 0.28s cubic-bezier(0.32,0.72,0,1)" }}>
        {/* Drag handle */}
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

/* ─── Inline desktop composer (for comments/replies) ─── */
export function InlineComposer({
  variant, parentPost, parentComment,
}: {
  variant: "comment" | "reply";
  parentPost?: ComposerParentPost;
  parentComment?: ComposerParentComment;
}) {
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
      avatar: ME_AVATAR, name: "You", time: "Just now",
      community: parentPost?.community ?? "Fan Budi",
      likes: 0, comments: 0, shares: 0, commentsList: [],
    };
    if (parentPost) addComment(parentPost.id, post);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setText(""); setMedia(null); setTags([]); setLocation(""); setGameId(""); setGameName(""); setExpanded(false); }, 1500);
  }, [text, media, gameId, gameName, location, tags, parentPost, variant]);

  const placeholder = variant === "comment"
    ? `Comment on ${parentPost?.author ?? "this post"}…`
    : `Reply to ${parentComment?.author ?? "this comment"}…`;

  return (
    <div className="flex items-start gap-2.5 w-full">
      <Avatar className="w-8 h-8 flex-shrink-0 mt-0.5">
        <AvatarImage src={ME_AVATAR} alt="You" className="object-cover" />
        <AvatarFallback className="text-xs">ME</AvatarFallback>
      </Avatar>

      <div className="flex-1 flex flex-col gap-2">
        {/* Input row */}
        <div className={`flex flex-col border rounded-2xl transition-all overflow-hidden ${expanded ? "border-red-300 shadow-sm" : "border-neutral-200 dark:border-neutral-700"}`}>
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
                rows={expanded ? 3 : 1}
                className="px-3 py-2.5 text-[13px] text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 outline-none resize-none bg-transparent leading-relaxed"
              />

              {expanded && (
                <>
                  {/* Media preview */}
                  {media && (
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

                  {/* Metadata pills */}
                  {(tags.length > 0 || location || gameName) && (
                    <div className="flex flex-wrap gap-1.5 px-3 pb-2">
                      {tags.map((t) => (
                        <span key={t} className="flex items-center gap-1 bg-blue-50 border border-blue-100 text-blue-700 rounded-full px-2 py-0.5 text-[10px] font-medium">
                          @{t}
                          <button type="button" onClick={() => setTags((p) => p.filter((x) => x !== t))}><XCircleIcon className="w-2.5 h-2.5" /></button>
                        </span>
                      ))}
                      {location && (
                        <span className="flex items-center gap-1 bg-green-50 border border-green-100 text-green-700 rounded-full px-2 py-0.5 text-[10px] font-medium">
                          <MapPinIcon className="w-2.5 h-2.5" />{location}
                          <button type="button" onClick={() => setLocation("")}><XCircleIcon className="w-2.5 h-2.5" /></button>
                        </span>
                      )}
                      {gameName && (
                        <span className="flex items-center gap-1 bg-red-50 border border-red-100 text-red-700 rounded-full px-2 py-0.5 text-[10px] font-medium">
                          <TvIcon className="w-2.5 h-2.5" />{gameName}
                          <button type="button" onClick={() => { setGameId(""); setGameName(""); }}><XCircleIcon className="w-2.5 h-2.5" /></button>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Expandable sub-panels */}
                  {openPanel === "tag" && (
                    <div className="px-3 pb-3">
                      <TagUserPanel tags={tags} onAdd={(n) => setTags((p) => p.includes(n) ? p : [...p, n])} onRemove={(n) => setTags((p) => p.filter((x) => x !== n))} />
                    </div>
                  )}
                  {openPanel === "location" && (
                    <div className="px-3 pb-3">
                      <LocationPanel location={location} onChange={setLocation} />
                    </div>
                  )}
                  {openPanel === "game" && (
                    <div className="px-3 pb-3">
                      <GamePickerPanel selectedId={gameId} onSelect={(id, name) => { setGameId(id); setGameName(name); setOpenPanel(null); }} />
                    </div>
                  )}

                  {/* Toolbar */}
                  <div className="flex items-center justify-between px-3 pb-2.5 gap-2 border-t border-neutral-100 dark:border-neutral-800 pt-2">
                    <div className="flex items-center gap-1">
                      <button type="button" title="Tag" onClick={() => togglePanel("tag")}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${openPanel === "tag" || tags.length > 0 ? "bg-blue-100 text-blue-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"}`}>
                        <TagIcon className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" title="Location" onClick={() => togglePanel("location")}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${openPanel === "location" || location ? "bg-green-100 text-green-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"}`}>
                        <MapPinIcon className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" title="Tag Game" onClick={() => togglePanel("game")}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${openPanel === "game" || gameId ? "bg-red-100 text-red-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"}`}>
                        <TvIcon className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" title="Add media" onClick={() => fileRef.current?.click()}
                        className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${media ? "bg-purple-100 text-purple-600" : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400"}`}>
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

/* ─── Main export: PostComposer (handles responsive layout) ─── */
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
      {/* Mobile: bottom sheet */}
      <div className="lg:hidden">
        <MobileBottomSheet onClose={onClose}>{body}</MobileBottomSheet>
      </div>
      {/* Desktop: modal */}
      <div className="hidden lg:block">
        <DesktopModal onClose={onClose}>{body}</DesktopModal>
      </div>
    </>
  );
}
