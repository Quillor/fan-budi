import { useState, useRef, useEffect } from "react";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { playClips, formatCount, PlayClip } from "@/data/plays";

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <i className={`${filled ? "fa-solid" : "fa-regular"} fa-heart text-white text-[22px] drop-shadow`} />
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
      onClick={onClick}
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

  const toggleLike = () => {
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  return (
    <div className="relative w-full h-full flex-shrink-0 overflow-hidden bg-black select-none">

      {/* Background image / video thumbnail */}
      <img
        src={clip.thumbnail}
        alt={clip.caption}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-300 ${paused ? "scale-100" : "scale-100"}`}
        draggable={false}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />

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

        {/* Like */}
        <ActionButton
          icon={<HeartIcon filled={liked} />}
          label={formatCount(likeCount)}
          onClick={(e) => { e?.stopPropagation(); toggleLike(); }}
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

function PlayFeed({ heightClass }: { heightClass: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      const idx = Math.round(el.scrollTop / el.clientHeight);
      setActiveIdx(idx);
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
      {playClips.map((clip, idx) => (
        <div
          key={clip.id}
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

            {/* Center — Play feed */}
            <div className="flex-1 min-w-0 flex items-center justify-center bg-neutral-950 overflow-hidden">
              <div className="relative h-full flex flex-col" style={{ width: "390px" }}>
                <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 z-20">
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
            </div>

            {/* Right sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 bg-white">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
