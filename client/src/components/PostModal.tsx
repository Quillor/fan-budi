import { useState, useEffect } from "react";
import {
  XIcon,
  MoreVerticalIcon,
  TrophyIcon,
  MessageCircleIcon,
  SendIcon,
  CheckCircleIcon,
  ImageIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getPostById } from "@/data/posts";

interface PostModalProps {
  postId: string;
  onClose: () => void;
}

export function PostModal({ postId, onClose }: PostModalProps) {
  const [comment, setComment] = useState("");
  const post = getPostById(postId);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal panel */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 flex flex-col"
        style={{ maxHeight: "90vh" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 flex-shrink-0">
          <div className="w-8" />
          <span className="font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
            {post?.community ?? "Post"}
          </span>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Close"
          >
            <XIcon className="w-5 h-5 text-neutral-950" />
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
              <div className="flex flex-col items-start px-0 py-2 w-full bg-white border-b border-neutral-200">
                {/* Author header */}
                <div className="flex items-center gap-2 px-4 py-0 w-full">
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarImage src={post.avatar} alt={post.name} className="object-cover" />
                    <AvatarFallback className="text-xs">
                      {post.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col items-start justify-center gap-1 flex-1">
                    <div className="flex items-center justify-between w-full">
                      <div className="inline-flex items-center gap-0.5">
                        <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                          {post.name}
                        </span>
                        {post.verified && (
                          <CheckCircleIcon className="w-3 h-3 text-neutral-600" />
                        )}
                      </div>
                      <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                        {post.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 w-full">
                      <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                        {post.community}
                      </span>
                    </div>

                    {post.badge && (
                      <Badge
                        variant="secondary"
                        className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg text-neutral-900 font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap hover:bg-neutral-100 border-0"
                      >
                        <TrophyIcon className="w-3 h-3 text-neutral-600" />
                        {post.badge}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Post text */}
                <div className="flex items-start px-4 py-2 w-full">
                  <p className="flex-1 font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
                    {post.text}
                  </p>
                </div>

                {/* Post image */}
                {post.image && (
                  <div className="w-full relative" style={{ paddingBottom: "75%" }}>
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${post.image})` }}
                      role="img"
                      aria-label={`${post.name}'s post image`}
                    />
                  </div>
                )}

                {/* Action bar */}
                <div className="flex items-center gap-3 px-4 py-2 w-full">
                  <button className="inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0">
                    <TrophyIcon className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {post.likes}
                    </span>
                  </button>
                  <button className="inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0">
                    <MessageCircleIcon className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {post.comments}
                    </span>
                  </button>
                  <button className="inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0">
                    <SendIcon className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
                    <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-600 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                      {post.shares}
                    </span>
                  </button>
                </div>
              </div>

              {/* Comments section */}
              <div className="flex flex-col w-full">
                <div className="px-4 py-2 border-b border-neutral-100">
                  <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)]">
                    Comments
                  </span>
                </div>

                {post.commentsList.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-col items-start px-4 py-3 w-full border-b border-neutral-100"
                  >
                    <div className="flex items-start gap-3 w-full">
                      <Avatar className="w-8 h-8 shrink-0 mt-0.5">
                        <AvatarImage src={c.avatar} alt={c.name} className="object-cover" />
                        <AvatarFallback className="text-xs">
                          {c.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col flex-1 gap-1">
                        <div className="flex items-center justify-between w-full">
                          <div className="inline-flex items-center gap-1">
                            <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] whitespace-nowrap [font-style:var(--paragraph-small-bold-font-style)]">
                              {c.name}
                            </span>
                            {c.badge && (
                              <span className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg">
                                <TrophyIcon className="w-2 h-2 text-neutral-600" />
                                <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                                  {c.badge}
                                </span>
                              </span>
                            )}
                          </div>
                          <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                            {c.time}
                          </span>
                        </div>

                        <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                          {c.community}
                        </span>

                        <p className="font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-900 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)] mt-1">
                          {c.text}
                        </p>

                        <div className="flex items-center gap-1 mt-1">
                          <TrophyIcon className="w-3 h-3 text-neutral-400" strokeWidth={1.5} />
                          <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-400 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] whitespace-nowrap [font-style:var(--paragraph-mini-regular-font-style)]">
                            {c.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Comment composer (pinned at bottom of modal) */}
        <div className="border-t border-neutral-200 px-4 py-3 flex-shrink-0 bg-white rounded-b-2xl">
          <div className="flex items-center gap-2 w-full">
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarImage src="/figmaAssets/image-3.png" alt="You" className="object-cover" />
              <AvatarFallback className="text-xs">ME</AvatarFallback>
            </Avatar>

            <div className="flex flex-1 items-center bg-white border border-neutral-200 rounded-full px-3 py-2 shadow-sm gap-2">
              <input
                type="text"
                placeholder="Leave a comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="flex-1 text-sm text-neutral-700 placeholder-neutral-400 outline-none bg-transparent"
              />
              <ImageIcon className="w-4 h-4 text-neutral-500 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
