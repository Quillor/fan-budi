import { useState, useEffect } from "react";
import {
  XIcon, MoreVerticalIcon, TrophyIcon, MessageCircleIcon, SendIcon, CheckCircleIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getPostById } from "@/data/posts";
import { InlineComposer } from "@/components/PostComposer";
import type { ComposerParentPost } from "@/components/PostComposer";
import { feedStore, subscribeToFeed, NewPost } from "@/store/feedStore";

interface PostModalProps {
  postId: string;
  onClose: () => void;
}

export function PostModal({ postId, onClose }: PostModalProps) {
  const post = getPostById(postId);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [newComments, setNewComments] = useState<NewPost[]>(
    feedStore.comments[postId] ?? []
  );

  useEffect(() => {
    return subscribeToFeed(() =>
      setNewComments([...(feedStore.comments[postId] ?? [])])
    );
  }, [postId]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const parentPost: ComposerParentPost | undefined = post
    ? { id: post.id, author: post.name, avatar: post.avatar, community: post.community, text: post.text }
    : undefined;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative bg-white dark:bg-neutral-950 rounded-2xl shadow-2xl w-full max-w-lg mx-4 flex flex-col"
        style={{ maxHeight: "90vh" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0">
          <div className="w-8" />
          <span className="text-[15px] font-bold text-neutral-950 dark:text-white">{post?.community ?? "Post"}</span>
          <button onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Close">
            <XIcon className="w-5 h-5 text-neutral-950 dark:text-white" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">
          {!post ? (
            <div className="flex items-center justify-center p-8">
              <p className="text-neutral-500">Post not found.</p>
            </div>
          ) : (
            <>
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
                  <div className="w-full relative" style={{ paddingBottom: "75%" }}>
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
                    <div className="flex items-start gap-3 w-full">
                      <Avatar className="w-7 h-7 shrink-0">
                        <AvatarImage src={c.avatar} className="object-cover" />
                        <AvatarFallback className="text-xs">ME</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col flex-1 gap-1">
                        <span className="text-[12px] font-bold text-neutral-900 dark:text-white">{c.name}</span>
                        <p className="text-[13px] text-neutral-800 dark:text-neutral-200">{c.text}</p>
                        <span className="text-[10px] text-neutral-400">{c.time}</span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Original comments */}
                {post.commentsList.map((c) => (
                  <div key={c.id} className="flex flex-col px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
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

                        {/* Inline reply composer */}
                        {replyTo === c.id && parentPost && (
                          <div className="mt-2">
                            <InlineComposer
                              variant="reply"
                              parentPost={parentPost}
                              parentComment={{ id: c.id, author: c.name, avatar: c.avatar, text: c.text }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Inline comment composer (pinned at bottom) */}
        {parentPost && (
          <div className="border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 flex-shrink-0 bg-white dark:bg-neutral-950 rounded-b-2xl">
            <InlineComposer variant="comment" parentPost={parentPost} />
          </div>
        )}
      </div>
    </div>
  );
}
