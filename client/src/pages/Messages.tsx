import { useState } from "react";
import { useLocation } from "wouter";
import { DesktopNav } from "@/components/DesktopNav";
import { GamesSidebar } from "@/components/GamesSidebar";
import { MessagesList } from "@/components/MessagesList";
import { ChatThread } from "@/components/ChatThread";
import { UserProfileCard } from "@/components/UserProfileCard";
import { MobileNavigationSection } from "./sections/MobileNavigationSection";
import { conversations, type Conversation } from "@/data/messagesData";

export function Messages() {
  const [, navigate] = useLocation();
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);

  const handleSelect = (conv: Conversation) => {
    setActiveConversation(conv);
  };

  return (
    <>
      {/* ─── MOBILE layout ─── */}
      <div className="lg:hidden flex flex-col h-screen bg-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-12 pb-3 border-b border-neutral-200 bg-white flex-shrink-0">
          <span
            className="text-[22px] font-bold text-neutral-950 uppercase tracking-widest"
            style={{ fontFamily: "'Sofia Sans Extra Condensed', sans-serif" }}
          >
            Messages
          </span>
          <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors">
            <i className="fa-solid fa-pen-to-square text-[15px] text-neutral-600" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-2 border-b border-neutral-100 flex-shrink-0">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-100">
            <i className="fa-solid fa-magnifying-glass text-[12px] text-neutral-400" />
            <input
              type="text"
              placeholder="Search messages"
              className="flex-1 bg-transparent text-[13px] text-neutral-950 placeholder-neutral-400 outline-none"
            />
          </div>
        </div>

        {/* Requests pill */}
        <div className="px-4 py-2 flex-shrink-0">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 hover:bg-neutral-50 transition-colors">
            <i className="fa-solid fa-inbox text-[12px] text-neutral-500" />
            <span className="text-[12px] font-medium text-neutral-700">Requests</span>
            <span className="text-[11px] bg-red-600 text-white rounded-full w-4 h-4 flex items-center justify-center font-bold">2</span>
          </button>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto pb-14">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => navigate(`/messages/${conv.id}`)}
              className="w-full flex items-center gap-3 px-4 h-[72px] text-left hover:bg-neutral-50 transition-colors border-b border-neutral-50"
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
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1 min-w-0">
                    <span className={`text-[13px] leading-tight truncate ${conv.unread ? "font-bold text-neutral-950" : "font-medium text-neutral-800"}`}>
                      {conv.name}
                    </span>
                    {conv.isVerified && (
                      <i className="fa-solid fa-circle-check text-[10px] text-red-600 flex-shrink-0" />
                    )}
                  </div>
                  <span className="text-[11px] text-neutral-400 flex-shrink-0">{conv.time}</span>
                </div>
                <p className={`text-[12px] leading-tight mt-0.5 truncate ${conv.unread ? "text-neutral-950 font-medium" : "text-neutral-500"}`}>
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
      <div className="hidden lg:flex flex-col w-full min-h-screen bg-white">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white">
          <DesktopNav />
        </div>

        <div className="flex fixed top-[72px] left-0 right-0 bottom-0 bg-neutral-100 justify-center overflow-hidden">
          <div className="flex w-full max-w-[1440px] bg-white min-h-0">

            {/* LEFT — Profile card of active person (or conversation list if none selected) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-r border-neutral-200">
              {activeConversation ? (
                <div className="flex flex-col h-full">
                  {/* Back to conversations */}
                  <button
                    onClick={() => setActiveConversation(null)}
                    className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 hover:bg-neutral-50 transition-colors flex-shrink-0 text-left w-full"
                  >
                    <i className="fa-solid fa-chevron-left text-[11px] text-neutral-400" />
                    <span className="text-[12px] text-neutral-500 font-medium">All Messages</span>
                  </button>
                  <div className="flex-1 overflow-y-auto">
                    <UserProfileCard conversation={activeConversation} />
                  </div>
                </div>
              ) : (
                <MessagesList
                  activeId={undefined}
                  onSelect={handleSelect}
                />
              )}
            </div>

            {/* CENTER — Chat thread (or empty state) */}
            <div className="flex-1 min-w-0 flex flex-col">
              {activeConversation ? (
                <ChatThread conversation={activeConversation} />
              ) : (
                /* Empty state — pick a conversation */
                <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-8 bg-neutral-50">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center">
                    <i className="fa-solid fa-comment text-[24px] text-neutral-300" />
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-neutral-950">Your Messages</p>
                    <p className="text-[13px] text-neutral-400 mt-1">Select a conversation to start chatting</p>
                  </div>
                  <button
                    onClick={() => handleSelect(conversations[0])}
                    className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-[13px] font-semibold transition-colors"
                  >
                    Start chatting
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT — Games sidebar (356px) */}
            <div className="w-[356px] flex-shrink-0 overflow-y-auto border-l border-neutral-200">
              <GamesSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
