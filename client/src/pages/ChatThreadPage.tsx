import { useLocation } from "wouter";
import { ChatThread } from "@/components/ChatThread";
import { conversations } from "@/data/messagesData";

interface Props {
  params: { id: string };
}

export function ChatThreadPage({ params }: Props) {
  const [, navigate] = useLocation();
  const conversation = conversations.find((c) => c.id === params.id) ?? conversations[0];

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-neutral-950">
      <ChatThread
        conversation={conversation}
        showBack
        onBack={() => navigate("/messages")}
      />
    </div>
  );
}
