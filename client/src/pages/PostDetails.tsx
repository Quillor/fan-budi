import { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import {
  ChevronLeftIcon, MoreVerticalIcon, TrophyIcon, MessageCircleIcon, SendIcon, CheckCircleIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getPostById } from "@/data/posts";
import { getNationPostById } from "@/data/nations";
import { InlineComposer } from "@/components/PostComposer";
import type { ComposerParentPost } from "@/components/PostComposer";
import { PostComposer } from "@/components/PostComposer";
import { useUser } from "@/store/userStore";
import { feedStore, subscribeToFeed, NewPost } from "@/store/feedStore";
import type { Comment, Post } from "@/data/posts";
import { clampAspectRatio } from "@/components/PostCard";
import type { PollOptionData } from "@/components/PollCard";

function DetailPollOptions({
  options: initialOptions,
  totalVotes: initialTotal,
  userVotedIndex: initialVoted,
  closed = false,
  winnerIndex,
}: {
  options: PollOptionData[];
  totalVotes: number;
  userVotedIndex?: number;
  closed?: boolean;
  winnerIndex?: number;
}) {
  const [options, setOptions] = useState(initialOptions);
  const [totalVotes, setTotalVotes] = useState(initialTotal);
  const [votedIndex, setVotedIndex] = useState<number | undefined>(initialVoted);

  const hasVoted = votedIndex !== undefined;
  const showResults = hasVoted || closed;
  const maxVotes = Math.max(...options.map((o) => o.votes));

  const handleVote = (idx: number) => {
    if (hasVoted || closed) return;
    const updated = options.map((o, i) => i === idx ? { ...o, votes: o.votes + 1 } : o);
    setOptions(updated);
    setTotalVotes((v) => v + 1);
    setVotedIndex(idx);
  };

  const handleUndo = () => {
    if (votedIndex === undefined || closed) return;
    const updated = options.map((o, i) => i === votedIndex ? { ...o, votes: Math.max(0, o.votes - 1) } : o);
    setOptions(updated);
    setTotalVotes((v) => Math.max(0, v - 1));
    setVotedIndex(undefined);
  };

  return (
    <div className="flex flex-col gap-2 px-4 py-2 w-full">
      {options.map((opt, idx) => {
        const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
        const isWinner = winnerIndex === idx || (closed && opt.votes === maxVotes && maxVotes > 0);
        const isVoted = votedIndex === idx;

        return (
          <button
            key={idx}
            type="button"
            onClick={() => handleVote(idx)}
            disabled={hasVoted || closed}
            data-testid={`detail-poll-option-${idx}`}
            className={[
              "relative flex items-center justify-between px-4 py-2.5 rounded-full text-[13px] transition-colors overflow-hidden w-full text-left",
              showResults
                ? isWinner
                  ? "border-2 border-red-500 dark:border-red-400 font-bold text-neutral-900 dark:text-white"
                  : "border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300"
                : "border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800",
            ].join(" ")}
          >
            {showResults && (
              <span
                className={`absolute inset-y-0 left-0 transition-all duration-500 ease-out rounded-full ${
                  isWinner ? "bg-red-100 dark:bg-red-900/30" : "bg-neutral-100 dark:bg-neutral-800"
                }`}
                style={{ width: `${pct}%` }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {isWinner && closed && <TrophyIcon className="w-3.5 h-3.5 text-red-500" />}
              {opt.label}
            </span>
            {showResults && (
              <span className="relative z-10 text-[12px] font-semibold">{pct}%</span>
            )}
          </button>
        );
      })}
      <div className="flex items-center justify-between px-1 mt-1">
        <span className="text-[11px] text-neutral-500">
          {totalVotes.toLocaleString()} votes{closed ? " · Final" : ""}
        </span>
        {hasVoted && !closed && (
          <button
            onClick={handleUndo}
            className="text-[11px] text-red-600 dark:text-red-400 font-medium hover:underline"
            data-testid="detail-poll-undo-vote"
          >
            Undo
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Subtle burst particles (same as in PostCard) ─────────── */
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
    { label: "Copy link",           icon: "fa-solid fa-link",          action: () => { navigator.clipboard.writeText(url); onClose(); } },
    { label: "Share on X",          icon: "fa-brands fa-x-twitter",    action: () => { window.open(`https://x.com/intent/tweet?url=${encodeURIComponent(url)}`, "_blank"); onClose(); } },
    { label: "Share on WhatsApp",   icon: "fa-brands fa-whatsapp",     action: () => { window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank"); onClose(); } },
    { label: "Share on Facebook",   icon: "fa-brands fa-facebook",     action: () => { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank"); onClose(); } },
  ];

  return (
    <div
      ref={ref}
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl shadow-xl overflow-hidden min-w-[190px]"
    >
      {options.map(({ label, icon, action }) => (
        <button
          key={label}
          onClick={action}
          className="flex items-center gap-3 w-full px-4 py-2.5 text-[13px] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-left"
        >
          <i className={`${icon} w-4 text-center text-neutral-400 text-[14px]`} />
          {label}
        </button>
      ))}
    </div>
  );
}

export const PostDetails = (): JSX.Element => {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { user } = useUser();
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [mobileComposerOpen, setMobileComposerOpen] = useState(false);
  const [newComments, setNewComments] = useState<NewPost[]>(
    feedStore.comments[params.id] ?? []
  );
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const commentsRef = useRef<HTMLDivElement>(null);

  /* ── Scroll to top on mount, then handle comment-scroll intent ── */
  useEffect(() => {
    window.scrollTo(0, 0);
    const target = sessionStorage.getItem("fb-scroll-target");
    if (target === "comments") {
      sessionStorage.removeItem("fb-scroll-target");
      requestAnimationFrame(() => {
        commentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [params.id]);

  useEffect(() => {
    return subscribeToFeed(() =>
      setNewComments([...(feedStore.comments[params.id] ?? [])])
    );
  }, [params.id]);

  const rawPost = getPostById(params.id);

  /* ── Nation post fallback ── */
  const post: Post | undefined = rawPost ?? (() => {
    const np = getNationPostById(params.id);
    if (!np) return undefined;
    const seed = params.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const commenters = [
      { avatar: "/figmaAssets/fan-carlos-mendez.png",    name: "Carlos Mendez",    community: np.nationName },
      { avatar: "/figmaAssets/fan-sofia-rodriguez.png",  name: "Sofia Rodriguez",  community: np.nationName },
      { avatar: "/figmaAssets/fan-mike-patterson.png",   name: "Mike Patterson",   community: np.nationName },
      { avatar: "/figmaAssets/fan-kevin-obrien.png",     name: "Kevin O'Brien",    community: np.nationName },
      { avatar: "/figmaAssets/fan-marcus-thompson.png",  name: "Marcus Thompson",  community: np.nationName },
    ];
    const ctexts = [
      "Absolutely love this! 🔥 This is why I'm part of this community.",
      "FACTS. Couldn't agree more with this one. 💯",
      "This team is something truly special. Best fans in sports, no debate. ❤️",
      "Needed to be said! The energy in this group is unmatched. 🙌",
      "This is the content I come here for every day. Keep it up! 🏆",
      "100% right. Every single word. This community hits different.",
    ];
    const commentsList: Comment[] = Array.from({ length: 4 }, (_, i): Comment => ({
      id: `${params.id}-sc-${i + 1}`,
      avatar: commenters[(seed + i) % commenters.length].avatar,
      name: commenters[(seed + i) % commenters.length].name,
      time: ["1hr","2hrs","3hrs","5hrs"][i],
      community: commenters[(seed + i) % commenters.length].community,
      text: ctexts[(seed + i * 3) % ctexts.length],
      likes: 5 + ((seed + i * 7) % 200),
    }));
    const fmtNum = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
    return {
      id: np.id, avatar: np.avatar, name: np.name, time: np.time,
      community: np.nationName, verified: false, badge: undefined,
      text: np.text, image: np.image,
      poll: np.poll,
      likes: fmtNum(np.likes), comments: String(np.comments), shares: fmtNum(np.shares),
      commentsList,
    } satisfies Post;
  })();

  const parentPost: ComposerParentPost | undefined = post
    ? { id: post.id, author: post.name, avatar: post.avatar, community: post.community, text: post.text }
    : undefined;

  if (!post) {
    return (
      <div className="flex flex-col w-full min-h-screen items-center justify-center bg-white dark:bg-neutral-950">
        <p className="text-neutral-500">Post not found.</p>
        <button className="mt-4 text-red-500 underline" onClick={() => navigate("/")}>Back to Feed</button>
      </div>
    );
  }

  const totalComments = post.commentsList.length + newComments.length;

  const handleTrophy = () => {
    const wasLiked = liked;
    setLiked((v) => !v);
    if (!wasLiked) {
      setBurst(true);
      setTimeout(() => setBurst(false), 700);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.name, text: post.text, url: `${window.location.origin}/post/${post.id}` }).catch(() => {});
    } else {
      setShareOpen((v) => !v);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950 relative">
      {/* Sticky top header */}
      <div className="sticky top-0 z-40 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 py-3">
        <button
          onClick={() => navigate("/")}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          aria-label="Go back"
        >
          <ChevronLeftIcon className="w-5 h-5 text-neutral-950 dark:text-white" />
        </button>
        <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{post.community}</span>
        <button
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          aria-label="More options"
        >
          <MoreVerticalIcon className="w-5 h-5 text-neutral-950 dark:text-white" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex flex-col w-full pb-[80px]">

        {/* ── Post card ── */}
        <div className="flex flex-col items-start px-0 py-2 w-full bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-2 px-4 py-0 w-full">
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarImage src={post.avatar} alt={post.name} className="object-cover" />
              <AvatarFallback className="text-xs">{post.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start justify-center gap-1 flex-1">
              <div className="flex items-center justify-between w-full">
                <div className="inline-flex items-center gap-0.5">
                  <span className="text-[13px] font-bold text-neutral-950 dark:text-white whitespace-nowrap">{post.name}</span>
                  {post.verified && <CheckCircleIcon className="w-3 h-3 text-red-600 ml-0.5" />}
                </div>
                <span className="text-[11px] text-neutral-500">{post.time}</span>
              </div>
              <span className="text-[11px] text-neutral-500">{post.community}</span>
              {post.badge && (
                <Badge
                  variant="secondary"
                  className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-[11px] text-neutral-900 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 border-0"
                >
                  <TrophyIcon className="w-3 h-3 text-neutral-600" />{post.badge}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-start px-4 py-2 w-full">
            <p className="flex-1 text-[14px] text-neutral-900 dark:text-neutral-100 leading-relaxed">{post.text}</p>
          </div>

          {post.image && (
            <div
              className="w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${post.image})`,
                aspectRatio: clampAspectRatio(post.aspectRatio),
              }}
            />
          )}
          {post.poll && (
            <DetailPollOptions
              options={post.poll.options}
              totalVotes={post.poll.totalVotes}
              userVotedIndex={post.poll.userVotedIndex}
              closed={post.poll.closed}
              winnerIndex={post.poll.winnerIndex}
            />
          )}

          {/* ── Action row (with real data + interactive) ── */}
          <div className="flex items-center gap-4 px-4 py-2 w-full">
            {/* Trophy */}
            <button
              onClick={handleTrophy}
              className={`relative inline-flex items-center gap-1.5 text-[12px] transition-colors ${liked ? "text-red-600" : "text-neutral-500 hover:text-red-500"}`}
              aria-label="React"
            >
              <span className={liked ? "fb-trophy-pop" : ""}>
                <TrophyIcon
                  className="w-4 h-4"
                  strokeWidth={liked ? 2.5 : 1.5}
                  fill={liked ? "currentColor" : "none"}
                />
              </span>
              <span>{post.likes}</span>
              {burst && <TrophyBurstEffect />}
            </button>

            {/* Comment — scrolls to comments section */}
            <button
              onClick={() => commentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="inline-flex items-center gap-1.5 text-[12px] text-neutral-500 hover:text-blue-500 transition-colors"
              aria-label="Comments"
            >
              <MessageCircleIcon className="w-4 h-4" strokeWidth={1.5} />
              <span>{totalComments}</span>
            </button>

            {/* Share */}
            <div className="relative">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 text-[12px] text-neutral-500 hover:text-green-500 transition-colors"
                aria-label="Share"
              >
                <SendIcon className="w-4 h-4" strokeWidth={1.5} />
                <span>{post.shares}</span>
              </button>
              {shareOpen && (
                <SharePopover postId={post.id} onClose={() => setShareOpen(false)} />
              )}
            </div>
          </div>
        </div>

        {/* ── Comments ── */}
        <div ref={commentsRef} id="comments" className="flex flex-col w-full">
          <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-800">
            <span className="text-[13px] font-bold text-neutral-950 dark:text-white">
              Comments ({totalComments})
            </span>
          </div>

          {/* New user-submitted comments */}
          {newComments.map((c) => (
            <div
              key={c.id}
              className="flex flex-col px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 bg-blue-50/30 dark:bg-blue-900/10"
            >
              <div className="flex items-start gap-3">
                <Avatar className="w-7 h-7 shrink-0">
                  <AvatarImage src={c.avatar} className="object-cover" />
                  <AvatarFallback className="text-xs">ME</AvatarFallback>
                </Avatar>
                <div className="flex flex-col flex-1 gap-0.5">
                  <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{c.name}</span>
                  <p className="text-[13px] text-neutral-800 dark:text-neutral-200">{c.text}</p>
                  <span className="text-[10px] text-neutral-400">{c.time}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Original post comments */}
          {post.commentsList.map((c) => (
            <div
              key={c.id}
              className="flex flex-col items-start px-4 py-3 w-full border-b border-neutral-100 dark:border-neutral-800"
            >
              <div className="flex items-start gap-3 w-full">
                <Avatar className="w-7 h-7 shrink-0 mt-0.5">
                  <AvatarImage src={c.avatar} alt={c.name} className="object-cover" />
                  <AvatarFallback className="text-xs">{c.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col flex-1 gap-1">
                  <div className="flex items-center justify-between w-full">
                    <div className="inline-flex items-center gap-1">
                      <span className="text-[12px] font-bold text-neutral-950 dark:text-white">{c.name}</span>
                      {c.badge && (
                        <span className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                          <TrophyIcon className="w-2 h-2 text-neutral-600 dark:text-neutral-400" />
                          <span className="text-[10px] text-neutral-900 dark:text-neutral-300">{c.badge}</span>
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-neutral-400">{c.time}</span>
                  </div>
                  <span className="text-[11px] text-neutral-400">{c.community}</span>
                  <p className="text-[13px] text-neutral-900 dark:text-neutral-100 mt-0.5">{c.text}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1">
                      <TrophyIcon className="w-3 h-3 text-neutral-400" strokeWidth={1.5} />
                      <span className="text-[11px] text-neutral-400">{c.likes}</span>
                    </div>
                    <button
                      onClick={() => setReplyTo(replyTo === c.id ? null : c.id)}
                      className="text-[11px] font-semibold text-neutral-400 hover:text-red-600 transition-colors"
                    >
                      {replyTo === c.id ? "Cancel" : "Reply"}
                    </button>
                  </div>

                  {replyTo === c.id && (
                    <>
                      <div className="hidden lg:block mt-2">
                        {parentPost && (
                          <InlineComposer
                            variant="reply"
                            parentPost={parentPost}
                            parentComment={{ id: c.id, author: c.name, avatar: c.avatar, text: c.text }}
                          />
                        )}
                      </div>
                      <div className="lg:hidden">
                        <PostComposer
                          variant="reply"
                          onClose={() => setReplyTo(null)}
                          parentPost={parentPost}
                          parentComment={{ id: c.id, author: c.name, avatar: c.avatar, text: c.text }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed bottom comment composer */}
      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 z-50">
        <div className="lg:hidden">
          <div onClick={() => setMobileComposerOpen(true)} className="flex items-center gap-2 cursor-text">
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
              <AvatarFallback className="text-xs">ME</AvatarFallback>
            </Avatar>
            <div className="flex flex-1 items-center bg-neutral-100 dark:bg-neutral-800 rounded-full px-4 py-2.5">
              <span className="text-[13px] text-neutral-400">Leave a comment…</span>
            </div>
          </div>
        </div>
        <div className="hidden lg:block">
          {parentPost && <InlineComposer variant="comment" parentPost={parentPost} />}
        </div>
      </div>

      {mobileComposerOpen && parentPost && (
        <PostComposer
          variant="comment"
          onClose={() => setMobileComposerOpen(false)}
          parentPost={parentPost}
        />
      )}
    </div>
  );
};
