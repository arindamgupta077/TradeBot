import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mic, Send } from "lucide-react";
import MessageBubble from "./message-bubble";
import TypingIndicator from "./typing-indicator";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatResponse {
  response: string;
  sessionId: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "👋 Hello! I'm your AI Trading Assistant created by NEXTGENAI. Ask me anything about Indian Stock Market, trading strategies, or financial analysis!",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [sessionId, setSessionId] = useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ 
        behavior: "smooth",
        block: "end",
        inline: "nearest"
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string): Promise<ChatResponse> => {
      const response = await apiRequest("POST", "/api/chat", {
        message,
        sessionId: sessionId || undefined,
      });
      return response.json();
    },
    onSuccess: (data) => {
      if (!sessionId) {
        setSessionId(data.sessionId);
      }
      
      const aiMessage: Message = {
        id: Date.now().toString() + "_ai",
        text: data.response,
        isUser: false,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, aiMessage]);
    },
    onError: (error) => {
      console.error("Chat error:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSend = () => {
    if (!inputMessage.trim() || sendMessageMutation.isPending) return;

    const userMessage: Message = {
      id: Date.now().toString() + "_user",
      text: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    sendMessageMutation.mutate(inputMessage);
    setInputMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      handleSend();
    }
  };

  return (
    <div className="glass-effect rounded-2xl p-6 h-96 lg:h-[500px] flex flex-col">
      {/* Chat Header */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-glass-border">
        <div className="flex items-center space-x-3">
          <div className="ai-avatar w-12 h-12 bg-gradient-to-r from-electric to-neon-teal rounded-full flex items-center justify-center">
            <i className="fas fa-chart-line text-white text-lg"></i>
          </div>
          <div>
            <h3 className="font-semibold">Trading AI Assistant</h3>
            <p className="text-sm text-green-400 flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Online • Created by NEXTGENAI
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-400 hover:text-white"
          data-testid="chat-menu-button"
        >
          <i className="fas fa-ellipsis-v"></i>
        </Button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 scrollbar-thin scrollbar-thumb-glass scrollbar-track-transparent">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message.text}
            isUser={message.isUser}
            timestamp={message.timestamp}
          />
        ))}
        
        {sendMessageMutation.isPending && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleSend();
        }}
        className="flex items-center space-x-3"
      >
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="Ask about stocks, trading strategies..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            className="glass-effect border-none rounded-xl px-4 py-3 pr-12 text-white placeholder-gray-400 focus:ring-2 focus:ring-electric bg-transparent"
            disabled={sendMessageMutation.isPending}
            data-testid="message-input"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            data-testid="voice-input-button"
          >
            <Mic className="w-4 h-4" />
          </Button>
        </div>
        <Button
          type="submit"
          className="glow-button w-12 h-12 rounded-xl flex items-center justify-center"
          disabled={!inputMessage.trim() || sendMessageMutation.isPending}
          data-testid="send-message-button"
        >
          <Send className="w-4 h-4 text-white" />
        </Button>
      </form>
    </div>
  );
}