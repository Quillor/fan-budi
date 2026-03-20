import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Link } from "wouter";
import { SendIcon, XIcon, CopyIcon, LinkIcon, Volume2Icon, VolumeXIcon } from "lucide-react";
import { DesktopNav } from "@/components/DesktopNav";
import { NationsSidebar } from "@/components/NationsSidebar";
import { GamesSidebar } from "@/components/GamesSidebar";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { InlineComposer } from "@/components/PostComposer";
import { playClips, formatCount, PlayClip, PlayComment } from "@/data/plays";

/* ─── Trophy icon ─── */
function TrophyIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24}
      stroke="white" strokeWidth={filled ? 0 : 1.8} fill={filled ? "white" : "none"}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))" }}>
      <path d="M6 9H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" />
      <path d="M18 9h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" />
      <path d="M6 4h12v9a6 6 0 0 1-12 0V4z" />
      <path d="M9 21h6" />
      <path d="M12 17v4" />
    </svg>
  );
}

/* ─── Confetti burst ─── */
const CONFETTI_COLORS = ["#FFD700","#FF6B35","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7","#DDA0DD","#98D8C8","#FF8B94","#A8E6CF","#FFB347","#87CEEB"];
function TrophyMegaBurst() {
  const angles = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-40">
      <span className="absolute rounded-full" style={{ width:190, height:190, background:"radial-gradient(circle,rgba(255,215,0,0.45) 0%,rgba(255,165,0,0.15) 55%,transparent 75%)", animation:"fb-glow-pulse 0.9s ease-in-out forwards" }} />
      <span className="relative flex items-center justify-center" style={{ animation:"fb-trophy-bounce 1.0s ease-out forwards" }} aria-hidden>
        <svg viewBox="0 0 24 24" width={88} height={88}>
          <defs>
            <linearGradient id="goldBody2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFEC5C"/><stop offset="38%" stopColor="#FFD700"/><stop offset="72%" stopColor="#FFA500"/><stop offset="100%" stopColor="#E07B00"/>
            </linearGradient>
          </defs>
          <path d="M6 9H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" stroke="#FFA500" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <path d="M18 9h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" stroke="#FFA500" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <path d="M6 4h12v9a6 6 0 0 1-12 0V4z" fill="url(#goldBody2)"/>
          <path d="M9 21h6" stroke="#FFD700" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 17v4" stroke="#FFA500" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </span>
      {angles.map((deg, i) => (
        <span key={i} className="absolute rounded-sm"
          style={{ width:i%2===0?"8px":"6px", height:i%3===0?"10px":"7px", backgroundColor:CONFETTI_COLORS[i%CONFETTI_COLORS.length],
            animation:`fb-particle 0.85s ease-out ${i*30}ms forwards`,
            "--tx":`${Math.cos((deg*Math.PI)/180)*70}px`,"--ty":`${Math.sin((deg*Math.PI)/180)*70}px`,
            transform:`rotate(${i*37}deg)` } as React.CSSProperties} />
      ))}
    </div>
  );
}

/* ─── Action button ─── */
function ActionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick?: () => void }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      className="flex flex-col items-center gap-1 bg-transparent border-none cursor-pointer p-0 group">
      <div className="w-11 h-11 rounded-full bg-black/30 backdrop-blur flex items-center justify-center group-hover:bg-black/50 transition-colors">
        {icon}
      </div>
      <span className="text-white text-[11px] font-semibold drop-shadow">{label}</span>
    </button>
  );
}

/* ─── Comments sheet ─── */
function CommentsSheet({ clip, onClose }: { clip: PlayClip; onClose: () => void }) {
  const [comments, setComments] = useState<PlayComment[]>(clip.initialComments);
  const [replyTo, setReplyTo] = useState<{ id: string; author: string } | null>(null);
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleReplies = (commentId: string) => {
    setExpandedReplies((prev) => {
      const next = new Set(prev);
      if (next.has(commentId)) next.delete(commentId);
      else next.add(commentId);
      return next;
    });
  };

  const parentPost = {
    id: clip.id,
    author: clip.creator.name,
    avatar: clip.creator.avatar,
    community: clip.nation,
    text: clip.caption,
  };

  return (
    <div className="fixed inset-0 z-[150] flex flex-col justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative bg-white dark:bg-neutral-950 rounded-t-3xl flex flex-col z-10"
        style={{ maxHeight: "80dvh", animation: "slideUp 0.28s cubic-bezier(0.32,0.72,0,1)" }}
        onClick={(e) => e.stopPropagation()}>

        {/* Handle + header */}
        <div className="flex-shrink-0 flex flex-col">
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-9 h-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          </div>
          <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-100 dark:border-neutral-800">
            <span className="text-[15px] font-bold text-neutral-900 dark:text-white">
              {formatCount(clip.comments + comments.filter(c => c.author === "You").length)} Comments
            </span>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
              <XIcon className="w-5 h-5 text-neutral-500" />
            </button>
          </div>
          {replyTo && (
            <div className="flex items-center justify-between px-4 py-2 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-900">
              <span className="text-[12px] text-blue-600 dark:text-blue-400 font-medium">Replying to @{replyTo.author}</span>
              <button onClick={() => setReplyTo(null)} className="text-[11px] text-blue-500 font-semibold">Cancel</button>
            </div>
          )}
        </div>

        {/* Comment list */}
        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-4 py-3 flex flex-col gap-4">
          {comments.map((c) => (
            <div key={c.id} className="flex flex-col gap-2">
              <div className="flex items-start gap-2.5">
                <img src={c.avatar} alt={c.author} className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-1.5 mb-0.5">
                    <span className="text-[13px] font-bold text-neutral-900 dark:text-white">{c.author}</span>
                    <span className="text-[11px] text-neutral-400">{c.time}</span>
                  </div>
                  <p className="text-[13px] text-neutral-800 dark:text-neutral-200 leading-snug">{c.text}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-[11px] text-neutral-400">{formatCount(c.likes)} likes</span>
                    <button onClick={() => setReplyTo({ id: c.id, author: c.author })}
                      className="text-[11px] font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors">
                      Reply
                    </button>
                    {c.replies.length > 0 && (
                      <button onClick={() => toggleReplies(c.id)}
                        className="text-[11px] font-semibold text-blue-500 hover:text-blue-600 transition-colors">
                        {expandedReplies.has(c.id) ? "Hide replies" : `View ${c.replies.length} repl${c.replies.length === 1 ? "y" : "ies"}`}
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {/* Nested replies */}
              {expandedReplies.has(c.id) && c.replies.map((r) => (
                <div key={r.id} className="flex items-start gap-2.5 ml-10">
                  <img src={r.avatar} alt={r.author} className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-1.5 mb-0.5">
                      <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{r.author}</span>
                      <span className="text-[10px] text-neutral-400">{r.time}</span>
                    </div>
                    <p className="text-[12px] text-neutral-800 dark:text-neutral-200 leading-snug">{r.text}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] text-neutral-400">{formatCount(r.likes)} likes</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Comment input */}
        <div className="flex-shrink-0 px-4 py-3 border-t border-neutral-100 dark:border-neutral-800">
          <InlineComposer variant="comment" parentPost={parentPost} />
        </div>
      </div>
      <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
    </div>
  );
}

/* ─── Share sheet ─── */
function ShareSheet({ clip, onClose }: { clip: PlayClip; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/play/${clip.id}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { label: "Copy link", icon: <LinkIcon className="w-5 h-5" />, action: copyLink },
    { label: "Share on X", icon: <i className="fa-brands fa-x-twitter text-[18px]" />, action: () => { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(clip.caption)}&url=${encodeURIComponent(url)}`,"_blank"); onClose(); } },
    { label: "Share on WhatsApp", icon: <i className="fa-brands fa-whatsapp text-[20px] text-green-500" />, action: () => { window.open(`https://wa.me/?text=${encodeURIComponent(clip.caption+" "+url)}`,"_blank"); onClose(); } },
    { label: "Share on Facebook", icon: <i className="fa-brands fa-facebook text-[20px] text-blue-600" />, action: () => { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,"_blank"); onClose(); } },
  ];

  return (
    <div className="fixed inset-0 z-[150] flex flex-col justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative bg-white dark:bg-neutral-950 rounded-t-3xl z-10 flex flex-col"
        style={{ animation: "slideUp 0.25s cubic-bezier(0.32,0.72,0,1)" }}
        onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-9 h-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        </div>
        <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-100 dark:border-neutral-800">
          <span className="text-[15px] font-bold text-neutral-900 dark:text-white">Share</span>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            <XIcon className="w-5 h-5 text-neutral-500" />
          </button>
        </div>
        <div className="flex flex-col py-2">
          {shareOptions.map((opt) => (
            <button key={opt.label} onClick={opt.action}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors text-left">
              <div className="w-8 h-8 flex items-center justify-center text-neutral-600 dark:text-neutral-400">
                {opt.icon}
              </div>
              <span className="text-[14px] font-medium text-neutral-800 dark:text-neutral-200">
                {opt.label === "Copy link" && copied ? "Copied!" : opt.label}
              </span>
            </button>
          ))}
        </div>
        <div className="h-safe-area-bottom pb-4" />
      </div>
    </div>
  );
}

/* ─── Expandable caption ─── */
function ExpandableCaption({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const capped = text.slice(0, 500);
  const needsTruncation = text.length > 0;

  /*
   * WCAG AA requires 4.5:1 contrast for normal text.
   * Videos can be any colour, so a plain drop-shadow is never enough.
   * Collapsed: multi-layer text-shadow burns the text into any frame.
   * Expanded: solid dark backdrop card → white text = ~12:1 contrast.
   */
  const vidTextShadow =
    "0 0 6px rgba(0,0,0,1), 0 1px 3px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,0.9)";

  return (
    <>
      {/* Dim overlay — behind everything so text stays readable */}
      {expanded && (
        <div
          className="absolute inset-0 z-20 pointer-events-auto"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.65) 40%, transparent 100%)" }}
          onClick={() => setExpanded(false)}
        />
      )}

      {/* z-30 so we always sit above the z-20 overlay */}
      <div className="relative z-30 pointer-events-auto">
        {expanded ? (
          /* Solid dark card — white on rgba(0,0,0,0.82) ≈ 11:1 contrast ✓ AA */
          <div className="bg-black/[0.82] rounded-xl px-3 py-2.5 backdrop-blur-sm">
            <p className="text-white text-[13px] font-medium leading-snug">
              {capped}
            </p>
            <button
              onClick={() => setExpanded(false)}
              className="text-white text-[12px] font-semibold mt-1.5 underline-offset-2 hover:underline transition-all"
            >
              less
            </button>
          </div>
        ) : (
          <div>
            <p
              className="text-white text-[13px] font-medium leading-snug line-clamp-2"
              style={{ textShadow: vidTextShadow }}
            >
              {text}
            </p>
            {needsTruncation && (
              <button
                onClick={() => setExpanded(true)}
                className="text-white text-[12px] font-semibold mt-0.5"
                style={{ textShadow: vidTextShadow }}
              >
                more
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

/* ─── Clip card ─── */
function ClipCard({ clip, isActive, isNearActive, isMuted, onToggleMute }: {
  clip: PlayClip;
  isActive: boolean;
  /** True if within ±2 slots — only then is the src attached */
  isNearActive: boolean;
  isMuted: boolean;
  onToggleMute: (e: React.MouseEvent) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(clip.likes);
  const [commentCount] = useState(clip.comments);
  const [shareCount, setShareCount] = useState(clip.shares);
  const [following, setFollowing] = useState(clip.creator.following);
  const [paused, setPaused] = useState(false);
  const [showMegaBurst, setShowMegaBurst] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);

  /* Sync muted prop → video element */
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted;
  }, [isMuted]);

  /* Control video play/pause based on active state */
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isActive && !paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isActive, paused]);

  const togglePause = useCallback(() => {
    setPaused((p) => {
      const next = !p;
      if (next) videoRef.current?.pause();
      else videoRef.current?.play().catch(() => {});
      return next;
    });
  }, []);

  const toggleLike = () => {
    const wasLiked = liked;
    setLiked((v) => !v);
    setLikeCount((c) => (wasLiked ? c - 1 : c + 1));
    if (!wasLiked) {
      setShowMegaBurst(true);
      setTimeout(() => setShowMegaBurst(false), 950);
    }
  };

  const handleShare = () => {
    setShareCount((c) => c + 1);
    setShowShare(true);
  };

  return (
    <div className="relative w-full h-full flex-shrink-0 overflow-hidden bg-black select-none">

      {/* Video — src only attached when within ±2 of the active slot to avoid
          the browser bulk-loading hundreds of video files simultaneously */}
      <video
        ref={videoRef}
        src={isNearActive ? clip.video : undefined}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        muted
        playsInline
        preload="none"
        draggable={false}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none z-10" />

      {/* Trophy burst */}
      {showMegaBurst && <TrophyMegaBurst />}

      {/* Tap-to-pause (behind UI) */}
      <div className="absolute inset-0 z-[11]" onClick={togglePause} aria-label="Pause/play" />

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
          <img src={clip.creator.avatar} alt={clip.creator.name}
            className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-lg" />
          <button
            onClick={(e) => { e.stopPropagation(); setFollowing((f) => !f); }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-none cursor-pointer transition-colors"
            style={{ backgroundColor: following ? "#737373" : "#dc2626" }}>
            {following ? <i className="fa-solid fa-check text-[8px]" /> : <i className="fa-solid fa-plus text-[8px]" />}
          </button>
        </div>

        {/* Trophy */}
        <ActionButton icon={<TrophyIcon filled={liked} />} label={formatCount(likeCount)} onClick={toggleLike} />

        {/* Comment */}
        <ActionButton
          icon={<i className="fa-regular fa-comment text-white text-[22px] drop-shadow" />}
          label={formatCount(commentCount)}
          onClick={() => setShowComments(true)}
        />

        {/* Share — matches PostCard (SendIcon) */}
        <ActionButton
          icon={<SendIcon className="w-6 h-6 text-white drop-shadow" strokeWidth={1.8} />}
          label={formatCount(shareCount)}
          onClick={handleShare}
        />

        {/* Mute / Unmute */}
        <div className="flex flex-col items-center gap-1">
          <button
            data-testid="button-mute-toggle"
            onClick={onToggleMute}
            className="w-11 h-11 rounded-full bg-black/40 backdrop-blur flex items-center justify-center border border-white/20 hover:bg-black/60 transition-colors cursor-pointer"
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

        {/* Nation avatar — navigates to nation page */}
        <div className="flex flex-col items-center gap-1">
          <Link to={`/nation/${clip.nationId}`} onClick={(e) => e.stopPropagation()}>
            <div className="w-11 h-11 rounded-full border-2 border-white/60 overflow-hidden bg-black/30 flex items-center justify-center hover:border-white transition-colors cursor-pointer">
              <img src={clip.nationLogo} alt={clip.nation} className="w-8 h-8 object-contain" />
            </div>
          </Link>
          <span className="text-white/70 text-[9px] font-medium text-center max-w-[44px] leading-tight">
            {clip.sport}
          </span>
        </div>
      </div>

      {/* ── BOTTOM INFO ── */}
      <div className="absolute bottom-0 left-0 right-16 z-30 px-4 pb-5 pt-8">
        {/* Creator */}
        <div className="flex items-center gap-2 mb-1.5 pointer-events-none">
          <span className="text-white text-[14px] font-bold drop-shadow">{clip.creator.name}</span>
          <span className="text-white/60 text-[12px]">{clip.creator.handle}</span>
        </div>

        {/* Expandable caption */}
        <ExpandableCaption text={clip.caption} />
      </div>

      {/* Sheets */}
      {showComments && <CommentsSheet clip={clip} onClose={() => setShowComments(false)} />}
      {showShare && <ShareSheet clip={clip} onClose={() => setShowShare(false)} />}
    </div>
  );
}

/* ─── Play feed ─── */
function PlayFeed({ heightClass }: { heightClass: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  /* Shuffle once on mount — start with one pass, append more on demand */
  const baseClips = useMemo(() => [...playClips].sort(() => Math.random() - 0.5), []);
  const [clips, setClips] = useState<PlayClip[]>(() => baseClips);

  const onToggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      const idx = Math.round(el.scrollTop / el.clientHeight);
      setActiveIdx(idx);
      /* Append another shuffled pass when user is within 4 clips of the end */
      setClips((prev) => {
        if (idx >= prev.length - 4) {
          return [...prev, ...baseClips.slice().sort(() => Math.random() - 0.5)];
        }
        return prev;
      });
    };
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [baseClips]);

  return (
    <div ref={containerRef}
      className={`w-full ${heightClass} overflow-y-scroll snap-y snap-mandatory`}
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
      {clips.map((clip, idx) => (
        <div key={`${clip.id}-${idx}`} className="w-full h-full snap-start snap-always flex-shrink-0" style={{ height: "100%" }}>
          <ClipCard
            clip={clip}
            isActive={activeIdx === idx}
            isNearActive={Math.abs(idx - activeIdx) <= 2}
            isMuted={isMuted}
            onToggleMute={onToggleMute}
          />
        </div>
      ))}
    </div>
  );
}

/* ─── Page ─── */
export function Play() {
  return (
    <>
      {/* MOBILE */}
      <div className="flex lg:hidden flex-col w-full bg-black" style={{ height: "100dvh" }}>
        <div className="flex-1 min-h-0 relative" style={{ height: "calc(100dvh - 56px)" }}>
          <PlayFeed heightClass="h-full" />
        </div>
        <div className="flex-shrink-0 z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-neutral-100 dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>

        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-950 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] min-h-0">

            {/* Left sidebar */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
              <NationsSidebar />
            </div>

            {/* Center — always black with 32px padding */}
            <div className="flex-1 min-w-0 flex flex-col overflow-hidden p-8" style={{ backgroundColor: "#000" }}>
              <div className="flex-shrink-0 flex items-center justify-between mb-3 z-20">
                <span className="text-white text-[13px] font-bold tracking-widest uppercase">For You</span>
                <div className="flex items-center gap-3">
                  <button className="text-white/60 hover:text-white text-[13px] font-medium transition-colors">Following</button>
                  <button className="text-white/60 hover:text-white transition-colors">
                    <i className="fa-solid fa-magnifying-glass text-[14px]" />
                  </button>
                </div>
              </div>
              <div className="flex-1 min-h-0 rounded-2xl overflow-hidden shadow-2xl">
                <PlayFeed heightClass="h-full" />
              </div>
            </div>

            {/* Right sidebar */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
