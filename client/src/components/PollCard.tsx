import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { TrophyIcon, MessageCircleIcon, SendIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ProfileLink } from "@/components/ProfileLink";
import { useLanguage } from "@/store/languageStore";
import type { PostCardBadge } from "@/components/PostCard";

export interface PollOptionData {
  label: string;
  votes: number;
}

export interface PollCardProps {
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
  postId?: string;

  options: PollOptionData[];
  totalVotes: number;
  userVotedIndex?: number;
  closed?: boolean;
  winnerIndex?: number;

  likesCount?: string;
  commentsCount?: string;
  sharesCount?: string;
  onCardClick?: () => void;
}

const BADGE_STYLES: Record<string, string> = {
  athlete: "bg-surface-overlay text-ink-on-badge",
  mvp: "bg-surface-overlay text-ink-on-badge",
  sponsored: "bg-surface-overlay text-ink-on-badge",
  verified: "bg-state-info-bg text-state-info-fg",
  default: "bg-surface-overlay text-ink-on-badge",
};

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

export function PollCard({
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
  postId,
  options: initialOptions,
  totalVotes: initialTotal,
  userVotedIndex: initialVoted,
  closed = false,
  winnerIndex,
  likesCount = "0",
  commentsCount = "0",
  sharesCount = "0",
  onCardClick,
}: PollCardProps) {
  const { t } = useLanguage();
  const [, navigate] = useLocation();
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const [options, setOptions] = useState(initialOptions);
  const [totalVotes, setTotalVotes] = useState(initialTotal);
  const [votedIndex, setVotedIndex] = useState<number | undefined>(initialVoted);

  const hasVoted = votedIndex !== undefined;
  const showResults = hasVoted || closed;

  const handleVote = useCallback((idx: number) => {
    if (hasVoted || closed) return;
    const updated = options.map((o, i) =>
      i === idx ? { ...o, votes: o.votes + 1 } : o,
    );
    setOptions(updated);
    setTotalVotes((v) => v + 1);
    setVotedIndex(idx);
  }, [hasVoted, closed, options]);

  const handleUndo = useCallback(() => {
    if (votedIndex === undefined || closed) return;
    const updated = options.map((o, i) =>
      i === votedIndex ? { ...o, votes: Math.max(0, o.votes - 1) } : o,
    );
    setOptions(updated);
    setTotalVotes((v) => Math.max(0, v - 1));
    setVotedIndex(undefined);
  }, [votedIndex, closed, options]);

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
      if (onCardClick) onCardClick();
      else {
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

  const maxVotes = Math.max(...options.map((o) => o.votes));

  return (
    <article
      className={[
        "flex flex-col items-start w-full bg-surface border-b border-line",
        postId ? "cursor-pointer" : "",
      ].filter(Boolean).join(" ")}
      onClick={navigateToPost}
      data-testid={postId ? `poll-card-${postId}` : "poll-card"}
    >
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
                    <span className="type-small-bold text-ink-primary whitespace-nowrap">{name}</span>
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

      <div
        className="flex flex-col gap-2 px-4 pb-2 w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {options.map((opt, idx) => {
          const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
          const isWinner = winnerIndex === idx || (closed && opt.votes === maxVotes && maxVotes > 0);
          const isVoted = votedIndex === idx;

          return (
            <button
              key={idx}
              type="button"
              disabled={closed}
              onClick={() => handleVote(idx)}
              data-testid={`poll-option-${idx}`}
              className={[
                "relative flex items-center w-full rounded-full border transition-all overflow-hidden",
                "px-4 py-2.5 text-left",
                !showResults && "hover:bg-surface-overlay border-line cursor-pointer",
                showResults && isWinner && "border-brand bg-brand/5",
                showResults && !isWinner && "border-line",
                showResults && "cursor-default",
                !showResults && "border-line",
              ].filter(Boolean).join(" ")}
            >
              {showResults && (
                <div
                  className={[
                    "absolute inset-y-0 left-0 rounded-full transition-all duration-500",
                    isWinner ? "bg-brand/15" : "bg-surface-overlay",
                  ].join(" ")}
                  style={{ width: `${pct}%` }}
                />
              )}

              <div className="relative flex items-center justify-between w-full z-10">
                <div className="flex items-center gap-2">
                  {showResults && isWinner && (
                    <TrophyIcon className="w-3.5 h-3.5 text-brand flex-shrink-0" strokeWidth={2} />
                  )}
                  <span
                    className={[
                      "type-small",
                      isVoted ? "type-small-bold text-ink-primary" : "text-ink-primary",
                      isWinner && showResults ? "type-small-bold" : "",
                    ].filter(Boolean).join(" ")}
                  >
                    {opt.label}
                  </span>
                </div>

                {showResults && (
                  <span
                    className={[
                      "type-small tabular-nums flex-shrink-0 ml-2",
                      isWinner ? "type-small-bold text-brand" : "text-ink-secondary",
                    ].join(" ")}
                  >
                    {pct}
                  </span>
                )}
              </div>
            </button>
          );
        })}

        <div className="flex items-center gap-2 mt-0.5">
          <span className="type-mini text-ink-tertiary">
            {totalVotes.toLocaleString()} vote{totalVotes !== 1 ? "s" : ""}
          </span>
          {hasVoted && !closed && (
            <button
              type="button"
              onClick={handleUndo}
              className="type-mini text-brand hover:underline"
              data-testid="poll-undo-vote"
            >
              Undo
            </button>
          )}
          {closed && (
            <span className="type-mini text-ink-tertiary">· Final</span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 py-2" onClick={(e) => e.stopPropagation()}>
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
          <span className="type-mini">{likesCount}</span>
          {burst && <TrophyBurstEffect />}
        </button>

        <button
          type="button"
          onClick={handleComment}
          aria-label="Comment"
          className="inline-flex items-center gap-1.5 text-ink-tertiary hover:text-brand transition-colors"
        >
          <MessageCircleIcon className="w-4 h-4" strokeWidth={1.5} />
          <span className="type-mini">{commentsCount}</span>
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share"
            className="inline-flex items-center gap-1.5 text-ink-tertiary hover:text-brand transition-colors"
          >
            <SendIcon className="w-4 h-4" strokeWidth={1.5} />
            <span className="type-mini">{sharesCount}</span>
          </button>
          {shareOpen && postId && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 bg-surface-raised border border-line rounded-xl shadow-xl overflow-hidden min-w-[180px]">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
                  setShareOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-2.5 type-small text-ink-primary hover:bg-surface-overlay transition-colors text-left"
              >
                <i className="fa-solid fa-link w-4 text-center text-ink-secondary text-[14px]" />
                Copy link
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
