import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export default function MessageBubble({ message, isUser, timestamp }: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "flex items-start space-x-3 message-bubble animate-slide-up",
        isUser ? "justify-end" : ""
      )}
      data-testid={`message-${isUser ? 'user' : 'ai'}`}
    >
      {!isUser && (
        <div className="w-8 h-8 bg-gradient-to-r from-electric to-neon-teal rounded-full flex items-center justify-center flex-shrink-0">
          <i className="fas fa-robot text-white text-sm"></i>
        </div>
      )}
      
      <div
        className={cn(
          "rounded-2xl px-4 py-3 max-w-xs lg:max-w-sm break-words",
          isUser
            ? "bg-gradient-to-r from-electric to-neon-teal rounded-tr-sm"
            : "glass-effect rounded-tl-sm"
        )}
      >
        <p className="text-sm whitespace-pre-wrap">{message}</p>
        <p className="text-xs text-gray-400 mt-1">
          {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {isUser && (
        <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
          <i className="fas fa-user text-white text-sm"></i>
        </div>
      )}
    </div>
  );
}