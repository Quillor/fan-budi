import { useState, useRef, useEffect, useCallback } from "react";
import {
  XIcon,
  Volume2Icon,
  VolumeXIcon,
  SendIcon,
} from "lucide-react";
import { registerVideoPlay } from "@/lib/videoRegistry";

/* ─── Progress scrubber ─── */
function VideoScrubber({ videoRef }: { videoRef: React.RefObject<HTMLVideoElement> }) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [dragging, setDragging] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const onTimeUpdate = () => { if (!dragging) setProgress(vid.currentTime); };
    const onLoadedMeta = () => setDuration(vid.duration);
    vid.addEventListener("timeupdate", onTimeUpdate);
    vid.addEventListener("loadedmetadata", onLoadedMeta);
    if (vid.duration) setDuration(vid.duration);
    return () => {
      vid.removeEventListener("timeupdate", onTimeUpdate);
      vid.removeEventListener("loadedmetadata", onLoadedMeta);
    };
  }, [videoRef, dragging]);

  const seekTo = useCallback((clientX: number) => {
    const bar = barRef.current;
    const vid = videoRef.current;
    if (!bar || !vid || !vid.duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const newTime = ratio * vid.duration;
    vid.currentTime = newTime;
    setProgress(newTime);
  }, [videoRef]);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setDragging(true);
    seekTo(e.clientX);
    const onMove = (ev: MouseEvent) => seekTo(ev.clientX);
    const onUp = () => { setDragging(false); window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [seekTo]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    e.stopPropagation();
    setDragging(true);
    seekTo(e.touches[0].clientX);
    const onMove = (ev: TouchEvent) => seekTo(ev.touches[0].clientX);
    const onEnd = () => { setDragging(false); window.removeEventListener("touchmove", onMove); window.removeEventListener("touchend", onEnd); };
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onEnd);
  }, [seekTo]);

  const pct = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 px-0 pb-1 pt-3" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 100%)" }}>
      <div
        ref={barRef}
        className="relative w-full h-[3px] bg-white/30 cursor-pointer group"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="absolute left-0 top-0 h-full bg-white transition-none rounded-full"
          style={{ width: `${pct}%` }}
        />
        <div
          className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md transition-opacity ${dragging ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
          style={{ left: `calc(${pct}% - 6px)` }}
        />
      </div>
    </div>
  );
}

/* ─── Shared data shape ─── */
export interface VideoPostItem {
  id: string;
  src: string;
  author: string;
  authorAvatar: string;
  community: string;
  body: string;
  likes: string;
  comments: string;
  shares: string;
}

/* ─── Trophy icon (matches Play page) ─── */
function TrophyIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 drop-shadow" strokeWidth={1.8}
      fill={filled ? "#facc15" : "none"}
      stroke={filled ? "#facc15" : "white"}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M6 2h12v6a6 6 0 01-12 0V2zM4 4H2v2a4 4 0 003 3.87M20 4h2v2a4 4 0 01-3 3.87M12 14v6M9 20h6" />
    </svg>
  );
}

/* ─── Single video card ─── */
function VideoCard({
  item, isActive, isMuted, onToggleMute, onClose,
}: {
  item: VideoPostItem;
  isActive: boolean;
  isMuted: boolean;
  onToggleMute: (e: React.MouseEvent) => void;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState(false);
  const [paused, setPaused] = useState(false);

  /* Sync muted prop → video */
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted;
  }, [isMuted]);

  /* Play/pause based on active state */
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isActive && !paused) {
      registerVideoPlay(vid);
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isActive, paused]);

  const togglePause = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    setPaused((p) => {
      const next = !p;
      if (next) {
        vid.pause();
      } else {
        registerVideoPlay(vid);
        vid.play().catch(() => {});
      }
      return next;
    });
  }, []);

  return (
    <div className="relative w-full h-full bg-black select-none overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        src={item.src}
        className="absolute inset-0 w-full h-full object-contain"
        loop
        muted
        playsInline
        draggable={false}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none z-10" />

      {/* Tap-to-pause */}
      <div className="absolute inset-0 z-[11]" onClick={togglePause} aria-label="Pause/play" />

      {/* Pause indicator */}
      {paused && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center backdrop-blur">
            <i className="fa-solid fa-play text-white text-[24px] ml-1" />
          </div>
        </div>
      )}

      {/* Close button — top left */}
      <button
        onClick={onClose}
        data-testid="button-video-modal-close"
        className="absolute top-4 left-4 z-30 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur border border-white/20 hover:bg-black/60 transition-colors"
        aria-label="Close"
      >
        <XIcon className="w-4 h-4 text-white" />
      </button>

      {/* ── RIGHT ACTION BUTTONS ── */}
      <div className="absolute right-3 bottom-28 z-30 flex flex-col items-center gap-5">

        {/* Like */}
        <button
          data-testid="button-video-like"
          onClick={(e) => { e.stopPropagation(); setLiked((v) => !v); }}
          className="flex flex-col items-center gap-1"
        >
          <TrophyIcon filled={liked} />
          <span className="text-white text-[10px] font-semibold drop-shadow">{item.likes}</span>
        </button>

        {/* Comment */}
        <button
          data-testid="button-video-comment"
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-1"
        >
          <i className="fa-regular fa-comment text-white text-[22px] drop-shadow" />
          <span className="text-white text-[10px] font-semibold drop-shadow">{item.comments}</span>
        </button>

        {/* Share */}
        <button
          data-testid="button-video-share"
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-1"
        >
          <SendIcon className="w-6 h-6 text-white drop-shadow" strokeWidth={1.8} />
          <span className="text-white text-[10px] font-semibold drop-shadow">{item.shares}</span>
        </button>

        {/* Mute */}
        <div className="flex flex-col items-center gap-1">
          <button
            data-testid="button-video-mute"
            onClick={onToggleMute}
            className="w-11 h-11 rounded-full bg-black/40 backdrop-blur flex items-center justify-center border border-white/20 hover:bg-black/60 transition-colors"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted
              ? <VolumeXIcon className="w-5 h-5 text-white drop-shadow" strokeWidth={1.8} />
              : <Volume2Icon className="w-5 h-5 text-white drop-shadow" strokeWidth={1.8} />
            }
          </button>
          <span className="text-white/70 text-[9px] font-medium">
            {isMuted ? "Unmute" : "Mute"}
          </span>
        </div>
      </div>

      {/* ── BOTTOM INFO ── */}
      <div className="absolute bottom-4 left-0 right-16 z-30 px-4 pb-0 pt-10">
        <div className="flex items-center gap-2 mb-1">
          <img
            src={item.authorAvatar}
            alt={item.author}
            className="w-8 h-8 rounded-full object-cover border border-white/40 flex-shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-white text-[13px] font-bold leading-tight truncate drop-shadow">
              {item.author}
            </span>
            <span className="text-white/60 text-[11px] leading-tight truncate">
              {item.community}
            </span>
          </div>
        </div>
        <p className="text-white text-[13px] leading-snug drop-shadow line-clamp-3 mt-1">
          {item.body}
        </p>
      </div>

      {/* ── SCRUBBER ── */}
      <VideoScrubber videoRef={videoRef} />
    </div>
  );
}

/* ─── Modal ─── */
export function VideoFeedModal({
  items,
  startId,
  onClose,
}: {
  items: VideoPostItem[];
  startId: string;
  onClose: () => void;
}) {
  const startIdx = Math.max(0, items.findIndex((p) => p.id === startId));
  const [activeIdx, setActiveIdx] = useState(startIdx);
  const [isMuted, setIsMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrolled = useRef(false);

  /* Scroll to start position after first render */
  useEffect(() => {
    const el = containerRef.current;
    if (!el || scrolled.current || startIdx === 0) return;
    scrolled.current = true;
    el.scrollTop = startIdx * el.clientHeight;
    setActiveIdx(startIdx);
  }, [startIdx]);

  /* Lock body scroll + ESC to close */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handler);
    };
  }, [onClose]);

  const onToggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  }, []);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    setActiveIdx(idx);
  }, []);

  return (
    <div className="fixed inset-0 z-[60] bg-black">
      <div
        ref={containerRef}
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        onScroll={handleScroll}
      >
        {items.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="w-full snap-start snap-always flex-shrink-0"
            style={{ height: "100dvh" }}
          >
            <VideoCard
              item={item}
              isActive={activeIdx === idx}
              isMuted={isMuted}
              onToggleMute={onToggleMute}
              onClose={onClose}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
