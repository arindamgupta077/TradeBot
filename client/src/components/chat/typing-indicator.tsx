export default function TypingIndicator() {
  return (
    <div className="flex items-start space-x-3 message-bubble animate-slide-up" data-testid="typing-indicator">
      <div className="w-8 h-8 bg-gradient-to-r from-electric to-neon-teal rounded-full flex items-center justify-center flex-shrink-0">
        <i className="fas fa-robot text-white text-sm"></i>
      </div>
      <div className="glass-effect rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-white rounded-full animate-typing"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-typing animation-delay-200"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-typing animation-delay-400"></div>
        </div>
      </div>
    </div>
  );
}