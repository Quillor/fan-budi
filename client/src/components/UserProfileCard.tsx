import { useLocation } from "wouter";
import { type Conversation, formatFollowers } from "@/data/messagesData";

interface UserProfileCardProps {
  conversation: Conversation;
}

export function UserProfileCard({ conversation }: UserProfileCardProps) {
  const [, navigate] = useLocation();

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-950 overflow-y-auto">

      {/* Cover banner */}
      <div className={`relative w-full h-[140px] bg-gradient-to-br ${conversation.coverGradient} flex-shrink-0`}>
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.4)_0%,transparent_70%)]" />
      </div>

      {/* Avatar — overlapping cover */}
      <div className="relative flex-shrink-0 flex items-end px-4 -mt-10 mb-2">
        <div className="relative">
          <img
            src={conversation.avatar}
            alt={conversation.name}
            className="w-20 h-20 rounded-full object-cover border-[3px] border-white dark:border-neutral-800 shadow-md"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${conversation.id}`;
            }}
          />
          {conversation.online && (
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white dark:border-neutral-950" />
          )}
        </div>
      </div>

      {/* Name + verified */}
      <div className="px-4 pb-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[16px] font-bold text-neutral-950 dark:text-white leading-tight">{conversation.name}</span>
          {conversation.isVerified && (
            <i className="fa-solid fa-circle-check text-[14px] text-red-600 flex-shrink-0" title="Verified athlete" />
          )}
        </div>
        <p className="text-[12px] text-neutral-400 mt-0.5">{conversation.username}</p>
      </div>

      {/* Nation tag */}
      {conversation.nationLabel && (
        <div className="px-4 pb-2">
          <button
            onClick={() => conversation.nation && navigate(`/nation/${conversation.nation}`)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            <i className="fa-solid fa-users text-[10px] text-red-600" />
            <span className="text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">{conversation.nationLabel}</span>
          </button>
        </div>
      )}

      {/* Bio */}
      {conversation.bio && (
        <div className="px-4 pb-3">
          <p className="text-[12px] text-neutral-600 leading-relaxed">{conversation.bio}</p>
        </div>
      )}

      {/* Stats row */}
      <div className="flex items-center gap-4 px-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex flex-col items-center">
          <span className="text-[14px] font-bold text-neutral-950 dark:text-white">{conversation.posts}</span>
          <span className="text-[10px] text-neutral-400 uppercase tracking-wide">Posts</span>
        </div>
        <div className="w-px h-8 bg-neutral-100 dark:bg-neutral-800" />
        <div className="flex flex-col items-center">
          <span className="text-[14px] font-bold text-neutral-950 dark:text-white">{formatFollowers(conversation.followers)}</span>
          <span className="text-[10px] text-neutral-400 uppercase tracking-wide">Followers</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 px-4 py-3 flex-shrink-0">
        <button className="flex-1 h-9 rounded-full bg-red-600 hover:bg-red-700 text-white text-[13px] font-semibold transition-colors">
          Follow
        </button>
        <button
          onClick={() => navigate(`/profile/${conversation.id}`)}
          className="flex-1 h-9 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-[13px] font-medium transition-colors"
        >
          View Profile
        </button>
      </div>

      {/* Divider */}
      <div className="px-4 pt-1 pb-2 flex-shrink-0">
        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">Recent Activity</span>
      </div>

      {/* Recent posts placeholder */}
      <div className="flex flex-col gap-2 px-4 pb-4">
        {[
          { text: "Game-day energy is unmatched 🔥", time: "2h" },
          { text: "Back in the gym, ready for the next one 💪", time: "1d" },
          { text: "Grateful for the fans, this community is incredible ❤️", time: "2d" },
        ].map((post, i) => (
          <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60">
            <img
              src={conversation.avatar}
              alt=""
              className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-0.5"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${conversation.id}${i}`;
              }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-semibold text-neutral-900 dark:text-white truncate">{conversation.name}</span>
                {conversation.isVerified && (
                  <i className="fa-solid fa-circle-check text-[9px] text-red-600 flex-shrink-0" />
                )}
              </div>
              <p className="text-[11px] text-neutral-600 leading-snug mt-0.5">{post.text}</p>
              <span className="text-[10px] text-neutral-400">{post.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
