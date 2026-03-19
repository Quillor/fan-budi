import { useState, useRef, useEffect } from "react";
import { messagesByConversation, type Conversation, type Message } from "@/data/messagesData";

interface ChatThreadProps {
  conversation: Conversation;
  onBack?: () => void;
  showBack?: boolean;
}

export function ChatThread({ conversation, onBack, showBack }: ChatThreadProps) {
  const [messages, setMessages] = useState<Message[]>(
    () => messagesByConversation[conversation.id] ?? []
  );
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(messagesByConversation[conversation.id] ?? []);
    setInput("");
  }, [conversation.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const msg: Message = {
      id: `m${Date.now()}`,
      conversationId: conversation.id,
      text,
      fromMe: true,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, msg]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-950">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0 bg-white dark:bg-neutral-950">
        {showBack && (
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0"
            aria-label="Back"
          >
            <i className="fa-solid fa-chevron-left text-[14px] text-neutral-600" />
          </button>
        )}

        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={conversation.avatar}
            alt={conversation.name}
            className="w-9 h-9 rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${conversation.id}`;
            }}
          />
          {conversation.online && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white dark:border-neutral-950" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-[14px] font-bold text-neutral-950 dark:text-white leading-tight truncate">
              {conversation.name}
            </p>
            {conversation.isVerified && (
              <i className="fa-solid fa-circle-check text-[12px] text-red-600 flex-shrink-0" title="Verified athlete" />
            )}
          </div>
          <p className="text-[11px] text-neutral-400 leading-tight">
            {conversation.online ? "Active now" : "Offline"}
          </p>
        </div>

        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0">
          <i className="fa-solid fa-ellipsis text-[14px] text-neutral-500 dark:text-neutral-400" />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2 bg-white dark:bg-neutral-950">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.fromMe ? "justify-end" : "justify-start"} items-end gap-2`}
          >
            {!msg.fromMe && (
              <div className="relative flex-shrink-0">
                <img
                  src={conversation.avatar}
                  alt={conversation.name}
                  className="w-7 h-7 rounded-full object-cover mb-0.5"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://i.pravatar.cc/150?u=${conversation.id}`;
                  }}
                />
              </div>
            )}

            <div className="flex flex-col gap-0.5 max-w-[72%]">
              {/* Sender label (athlete only, non-me) */}
              {!msg.fromMe && conversation.isVerified && (
                <div className="flex items-center gap-1 px-1">
                  <span className="text-[10px] font-semibold text-neutral-700 dark:text-neutral-400">{conversation.name}</span>
                  <i className="fa-solid fa-circle-check text-[8px] text-red-600" />
                </div>
              )}

              <div
                className={`px-3 py-2 rounded-2xl text-[13px] leading-snug break-words ${
                  msg.fromMe
                    ? "bg-red-600 text-white rounded-br-sm"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-950 dark:text-white rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
              <span className={`text-[10px] text-neutral-400 px-1 ${msg.fromMe ? "text-right" : "text-left"}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="flex-shrink-0 border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 bg-white dark:bg-neutral-950 flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/150?img=1"
          alt="You"
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
        />

        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 min-h-[36px]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${conversation.name.split(" ")[0]}…`}
            className="flex-1 bg-transparent text-[13px] text-neutral-950 dark:text-white placeholder-neutral-400 outline-none min-w-0"
          />
          <button className="flex-shrink-0 text-neutral-400 hover:text-neutral-600 transition-colors">
            <i className="fa-solid fa-image text-[14px]" />
          </button>
        </div>

        <button
          onClick={sendMessage}
          disabled={!input.trim()}
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
            input.trim()
              ? "bg-red-600 hover:bg-red-700 text-white"
              : "bg-neutral-100 dark:bg-neutral-800 text-neutral-400"
          }`}
          aria-label="Send"
        >
          <i className="fa-solid fa-paper-plane text-[12px]" />
        </button>
      </div>
    </div>
  );
}
