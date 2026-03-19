import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import {
  ChevronLeftIcon, MoreVerticalIcon, TrophyIcon, MessageCircleIcon, SendIcon, CheckCircleIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getPostById } from "@/data/posts";
import { InlineComposer } from "@/components/PostComposer";
import type { ComposerParentPost } from "@/components/PostComposer";
import { PostComposer } from "@/components/PostComposer";
import { feedStore, subscribeToFeed, NewPost } from "@/store/feedStore";

export const PostDetails = (): JSX.Element => {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [mobileComposerOpen, setMobileComposerOpen] = useState(false);
  const [newComments, setNewComments] = useState<NewPost[]>(
    feedStore.comments[params.id] ?? []
  );

  useEffect(() => {
    return subscribeToFeed(() =>
      setNewComments([...(feedStore.comments[params.id] ?? [])])
    );
  }, [params.id]);

  const post = getPostById(params.id);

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

  return (
    <div className="flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950 relative">
      {/* Sticky top header */}
      <div className="sticky top-0 z-40 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 py-3">
        <button onClick={() => navigate("/")}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" aria-label="Go back">
          <ChevronLeftIcon className="w-5 h-5 text-neutral-950 dark:text-white" />
        </button>
        <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{post.community}</span>
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" aria-label="More options">
          <MoreVerticalIcon className="w-5 h-5 text-neutral-950 dark:text-white" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex flex-col w-full pb-[80px]">
        {/* Post card */}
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
                  {post.verified && <CheckCircleIcon className="w-3 h-3 text-neutral-600" />}
                </div>
                <span className="text-[11px] text-neutral-500">{post.time}</span>
              </div>
              <span className="text-[11px] text-neutral-500">{post.community}</span>
              {post.badge && (
                <Badge variant="secondary" className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-[11px] text-neutral-900 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 border-0">
                  <TrophyIcon className="w-3 h-3 text-neutral-600" />{post.badge}
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-start px-4 py-2 w-full">
            <p className="flex-1 text-[14px] text-neutral-900 dark:text-neutral-100 leading-relaxed">{post.text}</p>
          </div>
          {post.image && (
            <div className="w-full relative" style={{ paddingBottom: "100%" }}>
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }} />
            </div>
          )}
          <div className="flex items-center gap-3 px-4 py-2 w-full">
            <button className="inline-flex items-center gap-1 text-[12px] text-neutral-600">
              <TrophyIcon className="w-4 h-4" strokeWidth={1.5} />{post.likes}
            </button>
            <button className="inline-flex items-center gap-1 text-[12px] text-neutral-600">
              <MessageCircleIcon className="w-4 h-4" strokeWidth={1.5} />{post.comments}
            </button>
            <button className="inline-flex items-center gap-1 text-[12px] text-neutral-600">
              <SendIcon className="w-4 h-4" strokeWidth={1.5} />{post.shares}
            </button>
          </div>
        </div>

        {/* Comments */}
        <div className="flex flex-col w-full">
          <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-800">
            <span className="text-[13px] font-bold text-neutral-950 dark:text-white">
              Comments ({post.commentsList.length + newComments.length})
            </span>
          </div>

          {/* New user comments */}
          {newComments.map((c) => (
            <div key={c.id} className="flex flex-col px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 bg-blue-50/30 dark:bg-blue-900/10">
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

          {/* Original comments */}
          {post.commentsList.map((c) => (
            <div key={c.id} className="flex flex-col items-start px-4 py-3 w-full border-b border-neutral-100 dark:border-neutral-800">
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

                  {/* Reply composer — desktop inline, mobile opens bottom sheet */}
                  {replyTo === c.id && (
                    <>
                      {/* Desktop inline */}
                      <div className="hidden lg:block mt-2">
                        {parentPost && (
                          <InlineComposer
                            variant="reply"
                            parentPost={parentPost}
                            parentComment={{ id: c.id, author: c.name, avatar: c.avatar, text: c.text }}
                          />
                        )}
                      </div>
                      {/* Mobile bottom sheet */}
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
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-neutral-200 px-4 py-3 z-50">
        {/* Mobile: tap to open full bottom-sheet composer */}
        <div className="lg:hidden">
          <div
            onClick={() => setMobileComposerOpen(true)}
            className="flex items-center gap-2"
          >
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarImage src="/figmaAssets/image-3.png" alt="You" className="object-cover" />
              <AvatarFallback className="text-xs">ME</AvatarFallback>
            </Avatar>
            <div className="flex flex-1 items-center bg-neutral-100 rounded-full px-4 py-2.5 cursor-text">
              <span className="text-[13px] text-neutral-400">Leave a comment…</span>
            </div>
          </div>
        </div>

        {/* Desktop: always-visible inline composer */}
        <div className="hidden lg:block">
          {parentPost && <InlineComposer variant="comment" parentPost={parentPost} />}
        </div>
      </div>

      {/* Mobile comment bottom sheet */}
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
