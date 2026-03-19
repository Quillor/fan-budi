import { useState, useRef, useEffect } from "react";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { playClips, formatCount, PlayClip } from "@/data/plays";

/* ── Trophy icon for Watch clips ── */
function TrophyIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      stroke="white"
      strokeWidth={filled ? 0 : 1.8}
      fill={filled ? "white" : "none"}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="drop-shadow"
      style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))" }}
    >
      <path d="M6 9H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" />
      <path d="M18 9h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" />
      <path d="M6 4h12v9a6 6 0 0 1-12 0V4z" />
      <path d="M9 21h6" />
      <path d="M12 17v4" />
    </svg>
  );
}

/* ── Centered mega-trophy burst shown on like in Watch ── */
const CONFETTI_COLORS = [
  "#FFD700", "#FF6B35", "#4ECDC4", "#45B7D1",
  "#96CEB4", "#FFEAA7", "#DDA0DD", "#98D8C8",
  "#FF8B94", "#A8E6CF", "#FFB347", "#87CEEB",
];

function TrophyMegaBurst() {
  const angles = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-40">
      {/* Gold glow ring */}
      <span
        className="absolute rounded-full"
        style={{
          width: 190, height: 190,
          background: "radial-gradient(circle, rgba(255,215,0,0.45) 0%, rgba(255,165,0,0.15) 55%, transparent 75%)",
          animation: "fb-glow-pulse 0.9s ease-in-out forwards",
        }}
      />

      {/* Gold trophy — flat bounce/wiggle pop */}
      <span
        className="relative flex items-center justify-center"
        style={{ animation: "fb-trophy-bounce 1.0s ease-out forwards" }}
        aria-hidden
      >
        <svg viewBox="0 0 24 24" width={88} height={88}>
          <defs>
            <linearGradient id="goldBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFEC5C" />
              <stop offset="38%" stopColor="#FFD700" />
              <stop offset="72%" stopColor="#FFA500" />
              <stop offset="100%" stopColor="#E07B00" />
            </linearGradient>
            <linearGradient id="goldShine" x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FFFDE0" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
            </linearGradient>
            <filter id="trophyGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <path d="M6 9H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" stroke="#FFA500" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M18 9h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" stroke="#FFA500" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M6 4h12v9a6 6 0 0 1-12 0V4z" fill="url(#goldBody)" filter="url(#trophyGlow)" />
          <path d="M8.5 4.5h4v6.5a3 3 0 0 1-1.5 2.6V4.5z" fill="url(#goldShine)" opacity="0.4" />
          <path d="M9 21h6" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 17v4" stroke="#FFA500" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>

      {/* Colorful confetti */}
      {angles.map((deg, i) => (
        <span
          key={i}
          className="absolute rounded-sm"
          style={{
            width: i % 2 === 0 ? "8px" : "6px",
            height: i % 3 === 0 ? "10px" : "7px",
            backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            animation: `fb-particle 0.85s ease-out ${i * 30}ms forwards`,
            "--tx": `${Math.cos((deg * Math.PI) / 180) * 70}px`,
            "--ty": `${Math.sin((deg * Math.PI) / 180) * 70}px`,
            transform: `rotate(${i * 37}deg)`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      className="flex flex-col items-center gap-1 bg-transparent border-none cursor-pointer p-0 group"
    >
      <div className="w-11 h-11 rounded-full bg-black/30 backdrop-blur flex items-center justify-center group-hover:bg-black/50 transition-colors">
        {icon}
      </div>
      <span className="text-white text-[11px] font-semibold drop-shadow">{label}</span>
    </button>
  );
}

function ClipCard({
  clip,
  isActive,
}: {
  clip: PlayClip;
  isActive: boolean;
}) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(clip.likes);
  const [commentCount] = useState(clip.comments);
  const [shareCount] = useState(clip.shares);
  const [following, setFollowing] = useState(clip.creator.following);
  const [paused, setPaused] = useState(false);
  const [showMegaBurst, setShowMegaBurst] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  /* Auto-play/pause based on active slide + user tap */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isActive && !paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isActive, paused]);

  const toggleLike = () => {
    const wasLiked = liked;
    setLiked((v) => !v);
    setLikeCount((c) => (wasLiked ? c - 1 : c + 1));
    if (!wasLiked) {
      setShowMegaBurst(true);
      setTimeout(() => setShowMegaBurst(false), 950);
    }
  };

  return (
    <div className="relative w-full h-full flex-shrink-0 overflow-hidden bg-black select-none">

      {/* Background: real video or fallback thumbnail */}
      {clip.video ? (
        <video
          ref={videoRef}
          src={clip.video}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          loop
          playsInline
          preload="auto"
          poster={clip.thumbnail}
        />
      ) : (
        <img
          src={clip.thumbnail}
          alt={clip.caption}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />

      {/* Mega trophy burst on like */}
      {showMegaBurst && <TrophyMegaBurst />}

      {/* Tap-to-pause hit area */}
      <div
        className="absolute inset-0 z-10"
        onClick={() => setPaused((p) => !p)}
        aria-label="Pause/play"
      />

      {/* Pause indicator */}
      {paused && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center backdrop-blur">
            <i className="fa-solid fa-play text-white text-[24px] ml-1" />
          </div>
        </div>
      )}

      {/* ── RIGHT ACTION BUTTONS ── */}
      <div className="absolute right-3 bottom-32 z-30 flex flex-col items-center gap-5">

        {/* Creator avatar + follow */}
        <div className="relative">
          <img
            src={clip.creator.avatar}
            alt={clip.creator.name}
            className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-lg"
          />
          <button
            onClick={() => setFollowing((f) => !f)}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-none cursor-pointer transition-colors"
            style={{ backgroundColor: following ? "#737373" : "#dc2626" }}
          >
            {following ? <i className="fa-solid fa-check text-[8px]" /> : <i className="fa-solid fa-plus text-[8px]" />}
          </button>
        </div>

        {/* Trophy / Reaction */}
        <ActionButton
          icon={<TrophyIcon filled={liked} />}
          label={formatCount(likeCount)}
          onClick={toggleLike}
          active={liked}
        />

        {/* Comment */}
        <ActionButton
          icon={<i className="fa-regular fa-comment text-white text-[22px] drop-shadow" />}
          label={formatCount(commentCount)}
        />

        {/* Share */}
        <ActionButton
          icon={<i className="fa-solid fa-share text-white text-[20px] drop-shadow" />}
          label={formatCount(shareCount)}
        />

        {/* Nation tag */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full border-2 border-white/40 overflow-hidden bg-black/30 flex items-center justify-center">
            <img
              src={clip.nationLogo}
              alt={clip.nation}
              className="w-8 h-8 object-contain"
            />
          </div>
          <span className="text-white/70 text-[9px] font-medium text-center max-w-[44px] leading-tight">
            {clip.sport}
          </span>
        </div>
      </div>

      {/* ── BOTTOM INFO ── */}
      <div className="absolute bottom-0 left-0 right-16 z-30 px-4 pb-5 pt-8 pointer-events-none">
        {/* Creator */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-white text-[14px] font-bold drop-shadow">{clip.creator.name}</span>
          <span className="text-white/60 text-[12px]">{clip.creator.handle}</span>
        </div>

        {/* Caption */}
        <p className="text-white text-[13px] font-medium leading-snug drop-shadow line-clamp-3 mb-2">
          {clip.caption}
        </p>

        {/* Song */}
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-music text-white/80 text-[11px]" />
          <span className="text-white/80 text-[11px] font-medium">{clip.song}</span>
        </div>
      </div>
    </div>
  );
}

/* Repeat clips N times so there's always room to scroll in both directions */
const LOOP_COPIES = 20;
const LOOP_CLIPS = Array.from({ length: LOOP_COPIES }, () => playClips).flat();
const LOOP_START = Math.floor(LOOP_COPIES / 2) * playClips.length; /* start in the middle */

function PlayFeed({ heightClass }: { heightClass: string }) {
  const [activeIdx, setActiveIdx] = useState(LOOP_START);
  const containerRef = useRef<HTMLDivElement>(null);
  const jumpingRef = useRef(false);

  /* Scroll to the starting position (middle of the buffer) on mount */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    /* Use scrollTop directly — avoids animation on initial position */
    el.scrollTop = LOOP_START * el.clientHeight;
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (jumpingRef.current) return;
      const idx = Math.round(el.scrollTop / el.clientHeight);
      setActiveIdx(idx);

      /* When within 3 clips of the end, silently jump back to same clip in earlier copy */
      const nearEnd = idx >= LOOP_CLIPS.length - playClips.length * 3;
      const nearStart = idx < playClips.length * 3;

      if (nearEnd || nearStart) {
        jumpingRef.current = true;
        /* Map current index back to the middle buffer section */
        const clipPos = idx % playClips.length;
        const targetIdx = LOOP_START + clipPos;
        el.scrollTop = targetIdx * el.clientHeight;
        setActiveIdx(targetIdx);
        /* Small delay to let the browser settle before re-enabling scroll tracking */
        setTimeout(() => { jumpingRef.current = false; }, 50);
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`w-full ${heightClass} overflow-y-scroll snap-y snap-mandatory scrollbar-hide`}
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {LOOP_CLIPS.map((clip, idx) => (
        <div
          key={`${clip.id}-${idx}`}
          className="w-full h-full snap-start snap-always flex-shrink-0"
          style={{ height: "100%" }}
        >
          <ClipCard clip={clip} isActive={activeIdx === idx} />
        </div>
      ))}
    </div>
  );
}

export function Play() {
  return (
    <>
      {/* ─── MOBILE layout ─── */}
      <div className="flex lg:hidden flex-col w-full bg-black" style={{ height: "100dvh" }}>
        {/* Full-screen feed */}
        <div className="flex-1 min-h-0 relative" style={{ height: "calc(100dvh - 56px)" }}>
          <PlayFeed heightClass="h-full" />
        </div>

        {/* Mobile nav */}
        <div className="flex-shrink-0 z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* ─── DESKTOP layout ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-neutral-950">
        {/* Fixed top nav */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>

        {/* 3-column layout — centered to 1440px */}
        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-950 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] min-h-0">

            {/* Left sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
              <NationsSidebar />
            </div>

            {/* Center — Play feed: always black, 32px padding all sides */}
            <div className="flex-1 min-w-0 flex flex-col overflow-hidden p-8" style={{ backgroundColor: "#000" }}>
              <div className="flex-shrink-0 flex items-center justify-between mb-3 z-20">
                <span className="text-white text-[13px] font-bold tracking-widest uppercase">
                  For You
                </span>
                <div className="flex items-center gap-3">
                  <button className="text-white/60 hover:text-white text-[13px] font-medium transition-colors">
                    Following
                  </button>
                  <button className="text-white/60 hover:text-white transition-colors">
                    <i className="fa-solid fa-magnifying-glass text-[14px]" />
                  </button>
                </div>
              </div>
              <div className="flex-1 min-h-0 rounded-2xl overflow-hidden shadow-2xl">
                <PlayFeed heightClass="h-full" />
              </div>
            </div>

            {/* Right sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
