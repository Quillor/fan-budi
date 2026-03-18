import { useParams, useLocation } from "wouter";
import {
  ChevronLeftIcon,
  MoreVerticalIcon,
  CheckCircleIcon,
  TrophyIcon,
  MessageCircleIcon,
  UserPlusIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProfileById } from "@/data/profiles";

export const UserProfile = (): JSX.Element => {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();

  const profile = getProfileById(params.id);

  if (!profile) {
    return (
      <div className="flex flex-col w-full min-h-screen items-center justify-center bg-white">
        <p className="text-neutral-500">Profile not found.</p>
        <button
          className="mt-4 text-red-500 underline"
          onClick={() => navigate(-1 as any)}
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      {/* Sticky header */}
      <div className="sticky top-0 z-40 bg-white border-b border-neutral-200 flex items-center justify-between px-4 py-3">
        <button
          onClick={() => navigate(-1 as any)}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Go back"
        >
          <ChevronLeftIcon className="w-5 h-5 text-neutral-950" />
        </button>

        <span className="font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
          {profile.name}
        </span>

        <button
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="More options"
        >
          <MoreVerticalIcon className="w-5 h-5 text-neutral-950" />
        </button>
      </div>

      {/* Banner image */}
      <div
        className="w-full h-[140px] bg-cover bg-center bg-neutral-200 relative"
        style={
          profile.banner
            ? { backgroundImage: `url(${profile.banner})` }
            : {}
        }
      >
        {/* Avatar overlapping banner */}
        <div className="absolute -bottom-10 left-4">
          <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden bg-neutral-100">
            <Avatar className="w-full h-full">
              <AvatarImage
                src={profile.avatar}
                alt={profile.name}
                className="object-cover w-full h-full"
              />
              <AvatarFallback className="text-lg">
                {profile.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      {/* Profile info */}
      <div className="flex flex-col w-full px-4 pt-12 pb-4 gap-3">
        {/* Name + verified + follow button */}
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-1">
              <span className="font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
                {profile.name}
              </span>
              {profile.verified && (
                <CheckCircleIcon className="w-4 h-4 text-neutral-600" />
              )}
            </div>

            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)]">
              {profile.community}
            </span>

            {profile.badge && (
              <Badge
                variant="secondary"
                className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-neutral-100 rounded-lg text-neutral-900 font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)] whitespace-nowrap hover:bg-neutral-100 border-0 w-fit"
              >
                <TrophyIcon className="w-3 h-3 text-neutral-600" />
                {profile.badge}
              </Badge>
            )}
          </div>

          <Button
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-sm font-medium"
          >
            <UserPlusIcon className="w-3.5 h-3.5" />
            Follow
          </Button>
        </div>

        {/* Bio */}
        <p className="font-paragraph-regular font-[number:var(--paragraph-regular-font-weight)] text-neutral-700 text-[length:var(--paragraph-regular-font-size)] tracking-[var(--paragraph-regular-letter-spacing)] leading-[var(--paragraph-regular-line-height)] [font-style:var(--paragraph-regular-font-style)]">
          {profile.bio}
        </p>

        {/* Stats row */}
        <div className="flex items-center gap-6 py-2 border-t border-b border-neutral-100">
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
              {profile.postsCount}
            </span>
            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)]">
              Posts
            </span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
              {profile.followers}
            </span>
            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)]">
              Followers
            </span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-paragraph-bold font-[number:var(--paragraph-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-bold-font-size)] tracking-[var(--paragraph-bold-letter-spacing)] leading-[var(--paragraph-bold-line-height)] [font-style:var(--paragraph-bold-font-style)]">
              {profile.following}
            </span>
            <span className="font-paragraph-mini-regular font-[number:var(--paragraph-mini-regular-font-weight)] text-neutral-500 text-[length:var(--paragraph-mini-regular-font-size)] tracking-[var(--paragraph-mini-regular-letter-spacing)] leading-[var(--paragraph-mini-regular-line-height)] [font-style:var(--paragraph-mini-regular-font-style)]">
              Following
            </span>
          </div>
        </div>
      </div>

      {/* Posts grid */}
      <div className="px-4 pb-2">
        <span className="font-paragraph-small-bold font-[number:var(--paragraph-small-bold-font-weight)] text-neutral-950 text-[length:var(--paragraph-small-bold-font-size)] tracking-[var(--paragraph-small-bold-letter-spacing)] leading-[var(--paragraph-small-bold-line-height)] [font-style:var(--paragraph-small-bold-font-style)]">
          Posts
        </span>
      </div>

      <div className="grid grid-cols-3 gap-0.5 px-0 pb-8">
        {profile.posts.map((post) => (
          <div
            key={post.id}
            className="relative aspect-square bg-neutral-100 overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${post.image})` }}
            />
            {/* Overlay with stats */}
            <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all flex items-end p-1">
              <div className="flex items-center gap-2 opacity-0 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-0.5">
                  <TrophyIcon className="w-3 h-3 text-white" />
                  <span className="text-white text-xs">{post.likes}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <MessageCircleIcon className="w-3 h-3 text-white" />
                  <span className="text-white text-xs">{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
