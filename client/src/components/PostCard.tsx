/**
 * PostCard — unified, self-contained post component.
 *
 * • Navigates to PostDetails on card click (or calls onCardClick for desktop modal).
 * • Trophy button toggles liked state with a subtle burst animation.
 * • Comment button navigates to the post and scrolls to the comments section.
 * • Share button uses the native Web Share API on mobile, a popover on desktop.
 */
import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { type LucideIcon, TrophyIcon, MessageCircleIcon, SendIcon, Volume2Icon, VolumeXIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ProfileLink } from "@/components/ProfileLink";
import { useLanguage } from "@/store/languageStore";

import { registerVideoPlay, unregisterVideo, isCurrentVideo } from "@/lib/videoRegistry";

export function clampAspectRatio(ratio?: number): number {
  const r = ratio ?? 1.5;
  return Math.min(2.33, Math.max(0.5625, r));
}

/* ─── FeedVideoPlayer ───────────────────────────────────────────
   Auto-plays when ≥50% visible. Single mute/unmute button.
   Tap the video to toggle pause.
──────────────────────────────────────────────────────────────── */
function FeedVideoPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const userPausedRef = useRef(false);

  /* IntersectionObserver — auto-play when ≥50% on screen */
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const { isIntersecting } = entries[0];
        if (isIntersecting && !userPausedRef.current) {
          registerVideoPlay(video);
          video.play()
            .then(() => setPlaying(true))
            .catch(() => {});
        } else if (!isIntersecting) {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      unregisterVideo(video);
    };
  }, []);

  /* Sync external pauses (e.g. another video taking over) */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPause = () => {
      if (!isCurrentVideo(video)) setPlaying(false);
    };
    const onPlay = () => setPlaying(true);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    return () => {
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, []);

  const togglePlay = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      registerVideoPlay(video);
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, []);

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black overflow-hidden"
      style={{ aspectRatio: "16/9", maxHeight: "480px" }}
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-contain"
        muted
        playsInline
        loop
        preload="metadata"
      />

      {/* Tap-to-pause overlay — covers the full video */}
      <div
        className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
        onClick={togglePlay}
        aria-label={playing ? "Pause" : "Play"}
        data-testid="button-feed-video-toggle"
      >
        {/* Play icon shown only while paused */}
        {!playing && (
          <div className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center pointer-events-none">
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-white fill-white ml-1" aria-hidden>
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </div>
        )}
      </div>

      {/* Mute button — bottom-right corner */}
      <button
        onClick={toggleMute}
        data-testid="button-feed-video-mute"
        aria-label={muted ? "Unmute" : "Mute"}
        className="absolute bottom-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center border border-white/20 hover:bg-black/80 transition-colors"
      >
        {muted
          ? <VolumeXIcon className="w-4 h-4 text-white" strokeWidth={1.8} />
          : <Volume2Icon className="w-4 h-4 text-white" strokeWidth={1.8} />
        }
      </button>
    </div>
  );
}

/* ─── Types ─────────────────────────────────────────────────── */
export interface PostCardBadge {
  icon?: LucideIcon;
  label: string;
  variant?: "athlete" | "mvp" | "sponsored" | "verified" | "default";
}

export interface PostCardProps {
  avatarSrc: string;
  avatarAlt: string;
  avatarFallback: string;
  name: string;
  profileId?: string;
  verified?: boolean;
  community?: string;
  timestamp: string;
  badges?: PostCardBadge[];

  body?: string;
  imageSrc?: string;
  imageAlt?: string;
  aspectRatio?: number;
  videoSrc?: string;

  postId?: string;
  likesCount?: string;
  commentsCount?: string;
  sharesCount?: string;

  /** Desktop override — open modal instead of navigating */
  onCardClick?: () => void;

  className?: string;
  noBorder?: boolean;

  /** Legacy — still accepted but overridden by the above counts when present */
  stats?: { icon: LucideIcon; count: string; label?: string }[];
}

/* ─── Badge colours ──────────────────────────────────────────── */
const BADGE_STYLES: Record<string, string> = {
  athlete:   "bg-surface-overlay text-ink-on-badge",
  mvp:       "bg-surface-overlay text-ink-on-badge",
  sponsored: "bg-surface-overlay text-ink-on-badge",
  verified:  "bg-state-info-bg text-state-info-fg",
  default:   "bg-surface-overlay text-ink-on-badge",
};

/* ─── Subtle burst particle (5 particles emitted on like) ─────── */
function TrophyBurstEffect() {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <span
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-red-500"
          style={{
            animation: `fb-particle 0.55s ease-out ${i * 30}ms forwards`,
            "--tx": `${Math.cos((deg * Math.PI) / 180) * 18}px`,
            "--ty": `${Math.sin((deg * Math.PI) / 180) * 18}px`,
          } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

/* ─── Desktop share popover ──────────────────────────────────── */
function SharePopover({ postId, onClose }: { postId: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const url = `${window.location.origin}/post/${postId}`;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const options = [
    {
      label: "Copy link",
      icon: "fa-link",
      action: () => { navigator.clipboard.writeText(url); onClose(); },
    },
    {
      label: "Share on X",
      icon: "fa-brands fa-x-twitter",
      action: () => { window.open(`https://x.com/intent/tweet?url=${encodeURIComponent(url)}`, "_blank"); onClose(); },
    },
    {
      label: "Share on WhatsApp",
      icon: "fa-brands fa-whatsapp",
      action: () => { window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank"); onClose(); },
    },
    {
      label: "Share on Facebook",
      icon: "fa-brands fa-facebook",
      action: () => { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank"); onClose(); },
    },
  ];

  return (
    <div
      ref={ref}
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 bg-surface-raised border border-line rounded-xl shadow-xl overflow-hidden min-w-[180px]"
    >
      {options.map(({ label, icon, action }) => (
        <button
          key={label}
          onClick={(e) => { e.stopPropagation(); action(); }}
          className="flex items-center gap-3 w-full px-4 py-2.5 type-small text-ink-primary hover:bg-surface-overlay transition-colors text-left"
        >
          <i className={`${icon} w-4 text-center text-ink-secondary text-[14px]`} />
          {label}
        </button>
      ))}
    </div>
  );
}

/* ─── Component ──────────────────────────────────────────────── */
export function PostCard({
  avatarSrc,
  avatarAlt,
  avatarFallback,
  name,
  profileId,
  verified,
  community,
  timestamp,
  badges,
  body,
  imageSrc,
  imageAlt,
  aspectRatio,
  videoSrc,
  postId,
  likesCount,
  commentsCount,
  sharesCount,
  onCardClick,
  className = "",
  noBorder = false,
  stats,
}: PostCardProps) {
  const { t } = useLanguage();
  const [, navigate] = useLocation();
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  // Resolve counts: explicit props beat legacy stats array
  const lCount = likesCount ?? stats?.find((s) => s.icon === TrophyIcon)?.count ?? "0";
  const cCount = commentsCount ?? stats?.find((s) => s.icon === MessageCircleIcon)?.count ?? "0";
  const sCount = sharesCount ?? stats?.find((s) => s.icon === SendIcon)?.count ?? "0";

  const navigateToPost = () => {
    if (onCardClick) {
      onCardClick();
    } else if (postId) {
      window.scrollTo(0, 0);
      navigate(`/post/${postId}`);
    }
  };

  const handleTrophy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const wasLiked = liked;
    setLiked((v) => !v);
    if (!wasLiked) {
      setBurst(true);
      setTimeout(() => setBurst(false), 700);
    }
  };

  const handleComment = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (postId) {
      sessionStorage.setItem("fb-scroll-target", "comments");
      if (onCardClick) {
        onCardClick();
      } else {
        window.scrollTo(0, 0);
        navigate(`/post/${postId}`);
      }
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share && postId) {
      navigator.share({
        title: name,
        text: body ?? "",
        url: `${window.location.origin}/post/${postId}`,
      }).catch(() => {});
    } else {
      setShareOpen((v) => !v);
    }
  };

  return (
    <article
      className={[
        "flex flex-col items-start w-full bg-surface",
        !noBorder && "border-b border-line",
        postId ? "cursor-pointer" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={navigateToPost}
    >
      {/* ── Header ── */}
      <div className="flex flex-col items-start px-0 py-2 w-full">
        <div className="flex items-center gap-2 px-4 w-full">
          {profileId ? (
            <ProfileLink profileId={profileId}>
              <Avatar className="w-8 h-8 shrink-0">
                <AvatarImage src={avatarSrc} alt={avatarAlt} className="object-cover" />
                <AvatarFallback className="type-mini">{avatarFallback}</AvatarFallback>
              </Avatar>
            </ProfileLink>
          ) : (
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarImage src={avatarSrc} alt={avatarAlt} className="object-cover" />
              <AvatarFallback className="type-mini">{avatarFallback}</AvatarFallback>
            </Avatar>
          )}

          <div className="flex flex-col items-start justify-center gap-1 flex-1">
            <div className="flex items-center justify-between w-full">
              <div className="inline-flex items-center gap-0.5">
                {profileId ? (
                  <ProfileLink profileId={profileId}>
                    <span
                      className="type-small-bold text-ink-primary whitespace-nowrap"
                    >
                      {name}
                    </span>
                  </ProfileLink>
                ) : (
                  <span className="type-small-bold text-ink-primary whitespace-nowrap">{name}</span>
                )}
                {verified && (
                  <svg
                    className="w-3 h-3 text-icon-secondary ml-0.5 flex-shrink-0"
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    aria-label={t("verified")}
                  >
                    <path d="M6 1L7.5 3.5H10L8 5.5L9 8L6 6.5L3 8L4 5.5L2 3.5H4.5L6 1Z" />
                  </svg>
                )}
              </div>
              <span className="type-mini text-ink-secondary whitespace-nowrap">{timestamp}</span>
            </div>

            {community && (
              <span className="type-mini text-ink-secondary whitespace-nowrap">{community}</span>
            )}

            {badges && badges.length > 0 && (
              <div className="inline-flex items-center gap-1 flex-wrap">
                {badges.map((badge, i) => {
                  const Icon = badge.icon;
                  const style = BADGE_STYLES[badge.variant ?? "default"];
                  return (
                    <Badge
                      key={i}
                      variant="secondary"
                      className={`inline-flex items-center gap-0.5 px-1 py-0.5 rounded-lg type-mini whitespace-nowrap ${style}`}
                    >
                      {Icon && <Icon className="w-2.5 h-2.5" strokeWidth={2} />}
                      {badge.label}
                    </Badge>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {body && (
          <div className="px-4 py-2 w-full">
            <p className="type-body text-ink-secondary w-full">{body}</p>
          </div>
        )}
      </div>

      {/* ── Image ── */}
      {imageSrc && (
        <div
          className="w-full bg-cover bg-center"
          style={{
            backgroundImage: imageSrc.startsWith("url(") ? imageSrc : `url(${imageSrc})`,
            aspectRatio: clampAspectRatio(aspectRatio),
          }}
          role="img"
          aria-label={imageAlt ?? name}
        />
      )}

      {/* ── Video ── */}
      {videoSrc && !imageSrc && (
        <div className="w-full" onClick={(e) => e.stopPropagation()}>
          <FeedVideoPlayer src={videoSrc} />
        </div>
      )}

      {/* ── Action row ── */}
      <div className="flex items-center gap-3 px-4 py-2" onClick={(e) => e.stopPropagation()}>
        {/* Trophy / Reaction */}
        <button
          type="button"
          onClick={handleTrophy}
          aria-label="React"
          className={`relative inline-flex items-center gap-1.5 transition-colors ${
            liked ? "text-brand" : "text-ink-tertiary hover:text-brand"
          }`}
        >
          <span className={`transition-transform ${liked ? "fb-trophy-pop" : ""}`}>
            <TrophyIcon
              className="w-4 h-4"
              strokeWidth={liked ? 2.5 : 1.5}
              fill={liked ? "currentColor" : "none"}
            />
          </span>
          <span className="type-mini">{lCount}</span>
          {burst && <TrophyBurstEffect />}
        </button>

        {/* Comment */}
        <button
          type="button"
          onClick={handleComment}
          aria-label="Comment"
          className="inline-flex items-center gap-1.5 text-ink-tertiary hover:text-brand transition-colors"
        >
          <MessageCircleIcon className="w-4 h-4" strokeWidth={1.5} />
          <span className="type-mini">{cCount}</span>
        </button>

        {/* Share */}
        <div className="relative">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share"
            className="inline-flex items-center gap-1.5 text-ink-tertiary hover:text-brand transition-colors"
          >
            <SendIcon className="w-4 h-4" strokeWidth={1.5} />
            <span className="type-mini">{sCount}</span>
          </button>
          {shareOpen && postId && (
            <SharePopover postId={postId} onClose={() => setShareOpen(false)} />
          )}
        </div>
      </div>
    </article>
  );
}
