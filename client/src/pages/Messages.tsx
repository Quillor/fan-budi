import { useState, useMemo, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { XIcon, SearchIcon } from "lucide-react";
import { DesktopNav } from "@/components/DesktopNav";
import { MessagesList } from "@/components/MessagesList";
import { ChatThread } from "@/components/ChatThread";
import { UserProfileCard } from "@/components/UserProfileCard";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { conversations, type Conversation } from "@/data/messagesData";
import { getAllProfiles } from "@/data/profiles";

/* ── New Message compose panel ── */
function NewMessagePanel({
  onClose,
  onStart,
}: {
  onClose: () => void;
  onStart: (conv: Conversation) => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const allProfiles = useMemo(() => getAllProfiles(), []);

  const results = useMemo(() => {
    if (!query.trim()) return allProfiles.slice(0, 8);
    const q = query.toLowerCase();
    return allProfiles
      .filter((p) =>
        p.name.toLowerCase().includes(q) ||
        (p.bio && p.bio.toLowerCase().includes(q)) ||
        (p.community && p.community.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [query, allProfiles]);

  const handleSelect = (profileId: string) => {
    const existing = conversations.find((c) => c.id === profileId);
    if (existing) {
      onStart(existing);
      return;
    }
    const profile = allProfiles.find((p) => p.id === profileId);
    if (!profile) return;
    const newConv: Conversation = {
      id: profile.id,
      name: profile.name,
      username: `@${profile.id.replace(/-/g, "")}`,
      avatar: profile.avatar,
      coverGradient: "from-red-900/60 to-neutral-900",
      bio: profile.bio ?? "",
      nation: undefined,
      nationLabel: profile.community,
      followers: 0,
      posts: 0,
      lastMessage: "No messages yet",
      time: "Now",
      unread: false,
      online: false,
      isVerified: profile.verified ?? false,
    };
    onStart(newConv);
  };

  return (
    <div className="absolute inset-0 z-[200] bg-white dark:bg-neutral-950 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0">
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <XIcon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
        </button>
        <span className="text-[15px] font-bold text-neutral-950 dark:text-white flex-1">New Message</span>
      </div>

      {/* Search input */}
      <div className="px-4 py-3 border-b border-neutral-100 dark:border-neutral-800 flex-shrink-0">
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800">
          <SearchIcon className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people…"
            data-testid="input-new-message-search"
            className="flex-1 bg-transparent text-[13px] text-neutral-950 dark:text-white placeholder-neutral-400 outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")} className="flex-shrink-0">
              <XIcon className="w-3 h-3 text-neutral-400" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto">
        {results.length === 0 ? (
          <p className="px-4 py-6 text-[13px] text-neutral-400 text-center">No people found for "{query}"</p>
        ) : (
          results.map((profile) => (
            <button
              key={profile.id}
              data-testid={`button-new-message-${profile.id}`}
              onClick={() => handleSelect(profile.id)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors border-b border-neutral-50 dark:border-neutral-800 text-left"
            >
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                onError={(e) => { (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${profile.id}`; }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-neutral-950 dark:text-white truncate">{profile.name}</p>
                {profile.community && (
                  <p className="text-[11px] text-neutral-400 dark:text-neutral-500 truncate">{profile.community}</p>
                )}
              </div>
              {profile.badge && (
                <span className="text-[10px] font-bold bg-red-100 dark:bg-red-950/40 text-red-600 px-1.5 py-0.5 rounded-full flex-shrink-0">
                  {profile.badge}
                </span>
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}

/* ── Main Messages page ── */
export function Messages() {
  const [, navigate] = useLocation();
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [newMsgOpen, setNewMsgOpen] = useState(false);
  const [extraConvs, setExtraConvs] = useState<Conversation[]>([]);

  const allConversations = useMemo(() => [...extraConvs, ...conversations], [extraConvs]);

  const handleSelect = (conv: Conversation) => {
    setActiveConversation(conv);
    setNewMsgOpen(false);
  };

  const handleNewStart = (conv: Conversation) => {
    if (!allConversations.find((c) => c.id === conv.id)) {
      setExtraConvs((prev) => [conv, ...prev]);
    }
    setActiveConversation(conv);
    setNewMsgOpen(false);
  };

  return (
    <>
      {/* ─── MOBILE layout ─── */}
      <div className="lg:hidden flex flex-col h-screen bg-white dark:bg-neutral-950 relative">
        {/* New message compose panel */}
        {newMsgOpen && (
          <NewMessagePanel
            onClose={() => setNewMsgOpen(false)}
            onStart={(conv) => { handleNewStart(conv); navigate(`/messages/${conv.id}`); }}
          />
        )}

        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-3 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 flex-shrink-0">
          <span
            className="text-[22px] font-bold text-neutral-950 dark:text-white uppercase tracking-widest"
            style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif" }}
          >
            Messages
          </span>
          <button
            data-testid="button-new-message"
            onClick={() => setNewMsgOpen(true)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <i className="fa-solid fa-pen-to-square text-[15px] text-neutral-600 dark:text-neutral-400" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-800 flex-shrink-0">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800">
            <i className="fa-solid fa-magnifying-glass text-[12px] text-neutral-400" />
            <input
              type="text"
              placeholder="Search messages"
              className="flex-1 bg-transparent text-[13px] text-neutral-950 dark:text-white placeholder-neutral-400 outline-none"
            />
          </div>
        </div>

        {/* Requests pill */}
        <div className="px-4 py-2 flex-shrink-0">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
            <i className="fa-solid fa-inbox text-[12px] text-neutral-500" />
            <span className="text-[12px] font-medium text-neutral-700 dark:text-neutral-300">Requests</span>
            <span className="text-[11px] bg-red-600 text-white rounded-full w-4 h-4 flex items-center justify-center font-bold">2</span>
          </button>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto pb-14">
          {allConversations.map((conv) => (
            <button
              key={conv.id}
              data-testid={`button-conversation-${conv.id}`}
              onClick={() => navigate(`/messages/${conv.id}`)}
              className="w-full flex items-center gap-3 px-4 h-[72px] text-left hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors border-b border-neutral-50 dark:border-neutral-800"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={conv.avatar}
                  alt={conv.name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${conv.id}`;
                  }}
                />
                {conv.online && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white dark:border-neutral-950" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1 min-w-0">
                    <span className={`text-[13px] leading-tight truncate ${conv.unread ? "font-bold text-neutral-950 dark:text-white" : "font-medium text-neutral-800 dark:text-neutral-300"}`}>
                      {conv.name}
                    </span>
                    {conv.isVerified && (
                      <i className="fa-solid fa-circle-check text-[10px] text-red-600 flex-shrink-0" />
                    )}
                  </div>
                  <span className="text-[11px] text-neutral-400 flex-shrink-0">{conv.time}</span>
                </div>
                <p className={`text-[12px] leading-tight mt-0.5 truncate ${conv.unread ? "text-neutral-950 dark:text-white font-medium" : "text-neutral-500 dark:text-neutral-400"}`}>
                  {conv.lastMessage}
                </p>
              </div>
              {conv.unread && <div className="w-2 h-2 rounded-full bg-red-600 flex-shrink-0" />}
              <i className="fa-solid fa-chevron-right text-[10px] text-neutral-300 flex-shrink-0" />
            </button>
          ))}
        </div>

        <div className="fixed bottom-0 left-0 right-0 z-50">
          <MobileNavigationSection />
        </div>
      </div>

      {/* ─── DESKTOP layout ─── */}
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white dark:bg-neutral-950">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-950">
          <DesktopNav />
        </div>

        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 dark:bg-neutral-900 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white dark:bg-neutral-950 min-h-0">

            {/* LEFT — Conversation list + new message panel overlay */}
            <div className="w-[356px] flex-shrink-0 border-r border-neutral-200 dark:border-neutral-800 flex flex-col min-h-0 relative">
              {newMsgOpen && (
                <NewMessagePanel
                  onClose={() => setNewMsgOpen(false)}
                  onStart={handleNewStart}
                />
              )}
              <MessagesList
                activeId={activeConversation?.id}
                onSelect={handleSelect}
                onNewMessage={() => setNewMsgOpen(true)}
                extraConversations={extraConvs}
              />
            </div>

            {/* CENTER — Chat thread (or empty state) */}
            <div className="flex-1 min-w-0 flex flex-col">
              {activeConversation ? (
                <ChatThread conversation={activeConversation} />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-8 bg-neutral-50 dark:bg-neutral-900">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                    <i className="fa-solid fa-comment text-[24px] text-neutral-300 dark:text-neutral-600" />
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-neutral-950 dark:text-white">Your Messages</p>
                    <p className="text-[13px] text-neutral-400 mt-1">Select a conversation or start a new one</p>
                  </div>
                  <button
                    data-testid="button-new-message-desktop"
                    onClick={() => setNewMsgOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-[13px] font-semibold transition-colors"
                  >
                    New Message
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT — Profile card of active person */}
            {activeConversation && (
              <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200 dark:border-neutral-800">
                <UserProfileCard conversation={activeConversation} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
