import { conversations, type Conversation } from "@/data/messagesData";

interface MessagesListProps {
  activeId?: string;
  onSelect: (conv: Conversation) => void;
  onNewMessage?: () => void;
  extraConversations?: Conversation[];
}

export function MessagesList({ activeId, onSelect, onNewMessage, extraConversations = [] }: MessagesListProps) {
  const allConvs = [...extraConversations, ...conversations];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0">
        <span className="text-[13px] font-bold text-neutral-950 dark:text-white uppercase tracking-widest">
          Messages
        </span>
        <button
          data-testid="button-new-message-list"
          onClick={onNewMessage}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <i className="fa-solid fa-pen-to-square text-[14px] text-neutral-500 dark:text-neutral-400" />
        </button>
      </div>

      {/* Search */}
      <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-800 flex-shrink-0">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800">
          <i className="fa-solid fa-magnifying-glass text-[11px] text-neutral-400" />
          <input
            type="text"
            placeholder="Search messages"
            className="flex-1 bg-transparent text-[13px] text-neutral-950 dark:text-white placeholder-neutral-400 outline-none"
          />
        </div>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto">
        {allConvs.map((conv) => {
          const isActive = activeId === conv.id;
          return (
            <button
              key={conv.id}
              data-testid={`button-conversation-list-${conv.id}`}
              onClick={() => onSelect(conv)}
              className={`w-full flex items-center gap-3 px-4 h-[72px] flex-shrink-0 text-left transition-colors border-b border-neutral-50 dark:border-neutral-800 ${
                isActive ? "bg-red-50 dark:bg-red-950/30 border-l-[3px] border-l-red-600" : "hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
              }`}
            >
              {/* Avatar */}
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
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white dark:border-neutral-900" />
                )}
              </div>

              {/* Text */}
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
                <p className={`text-[12px] leading-tight mt-0.5 truncate ${conv.unread ? "text-neutral-950 dark:text-neutral-200 font-medium" : "text-neutral-500"}`}>
                  {conv.lastMessage}
                </p>
              </div>

              {/* Unread dot */}
              {conv.unread && (
                <div className="w-2 h-2 rounded-full bg-red-600 flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
