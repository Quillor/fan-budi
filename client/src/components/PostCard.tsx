/**
 * PostCard — unified post component replacing:
 *   PostHeaderSection, MainFeedSection, PostActionsSection,
 *   PostTextSection, UserPostSection
 *
 * To add a new post variant, pass different props — no new component needed.
 * To change a style globally, edit the class strings here (ONE place).
 */
import { type LucideIcon, MessageCircleIcon, SendIcon, TrophyIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ProfileLink } from "@/components/ProfileLink";
import { useLanguage } from "@/store/languageStore";

/* ─── Types ─────────────────────────────────────────────────── */
export interface PostCardBadge {
  icon?: LucideIcon;
  label: string;
  /** "athlete" | "mvp" | "sponsored" | "verified" — controls badge colour */
  variant?: "athlete" | "mvp" | "sponsored" | "verified" | "default";
}

export interface PostCardStat {
  icon: LucideIcon;
  count: string;
  label?: string;
}

export interface PostCardProps {
  /** Author */
  avatarSrc: string;
  avatarAlt: string;
  avatarFallback: string;
  name: string;
  profileId?: string;
  /** Whether to render a verified checkmark next to the name */
  verified?: boolean;
  /** Secondary line (community name, team name, etc.) */
  community?: string;
  /** Relative time string */
  timestamp: string;
  /** Badges rendered under the author secondary line */
  badges?: PostCardBadge[];

  /** Content */
  body?: string;
  /** Full-bleed image below the body text */
  imageSrc?: string;
  imageAlt?: string;
  /** Stats row at the bottom */
  stats?: PostCardStat[];

  /** Presentational wrapper options */
  className?: string;
  /** Whether to suppress the bottom border (e.g. last card in a list) */
  noBorder?: boolean;
}

/* ─── Badge variant styles ────────────────────────────────────── */
const BADGE_STYLES: Record<string, string> = {
  athlete:   "bg-surface-overlay text-ink-on-badge",
  mvp:       "bg-surface-overlay text-ink-on-badge",
  sponsored: "bg-surface-overlay text-ink-on-badge",
  verified:  "bg-state-info-bg text-state-info-fg",
  default:   "bg-surface-overlay text-ink-on-badge",
};

/* ─── Default stats (trophy / comment / share) ───────────────── */
const DEFAULT_STATS: PostCardStat[] = [
  { icon: TrophyIcon,        count: "1.2k" },
  { icon: MessageCircleIcon, count: "85"   },
  { icon: SendIcon,          count: "572"  },
];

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
  stats = DEFAULT_STATS,
  className = "",
  noBorder = false,
}: PostCardProps) {
  const { t } = useLanguage();

  return (
    <article
      className={[
        "flex flex-col items-start w-full bg-surface",
        !noBorder && "border-b border-line",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* ── Post header ── */}
      <div className="flex flex-col items-start px-0 py-2 w-full">
        <div className="flex items-center gap-2 px-4 w-full">
          {/* Avatar */}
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

          {/* Name + meta */}
          <div className="flex flex-col items-start justify-center gap-1 flex-1">
            {/* Name row */}
            <div className="flex items-center justify-between w-full">
              <div className="inline-flex items-center gap-0.5">
                {profileId ? (
                  <ProfileLink profileId={profileId}>
                    <span className="type-small-bold text-ink-primary whitespace-nowrap">
                      {name}
                    </span>
                  </ProfileLink>
                ) : (
                  <span className="type-small-bold text-ink-primary whitespace-nowrap">
                    {name}
                  </span>
                )}
                {verified && (
                  <svg
                    className="w-3 h-3 text-icon-secondary ml-0.5 flex-shrink-0"
                    viewBox="0 0 12 12" fill="currentColor" aria-label={t("verified")}
                  >
                    <path d="M6 1L7.5 3.5H10L8 5.5L9 8L6 6.5L3 8L4 5.5L2 3.5H4.5L6 1Z" />
                  </svg>
                )}
              </div>
              <span className="type-mini text-ink-secondary whitespace-nowrap">
                {timestamp}
              </span>
            </div>

            {/* Community */}
            {community && (
              <div className="flex items-center w-full">
                <span className="type-mini text-ink-secondary whitespace-nowrap">
                  {community}
                </span>
              </div>
            )}

            {/* Badges */}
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

        {/* ── Body text ── */}
        {body && (
          <div className="px-4 py-2 w-full">
            <p className="type-body text-ink-secondary w-full">{body}</p>
          </div>
        )}
      </div>

      {/* ── Full-bleed image ── */}
      {imageSrc && (
        <div
          className="h-[375px] w-full bg-cover bg-center"
          style={{ backgroundImage: imageSrc?.startsWith("url(") ? imageSrc : `url(${imageSrc})` }}
          role="img"
          aria-label={imageAlt ?? name}
        />
      )}

      {/* ── Stats / action row ── */}
      {stats && stats.length > 0 && (
        <div className="flex items-center gap-3 px-4 py-1.5">
          {stats.map(({ icon: Icon, count, label }, i) => (
            <button
              key={i}
              type="button"
              aria-label={label ?? count}
              className="inline-flex items-center gap-1.5 cursor-pointer hover:opacity-70 transition-opacity"
            >
              <Icon className="w-4 h-4 text-icon-secondary" strokeWidth={1.5} />
              <span className="type-mini text-ink-tertiary">{count}</span>
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
