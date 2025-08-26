import { Button } from "@/components/ui/button";
import ChatInterface from "@/components/chat/chat-interface";

export default function HeroSection() {
  const scrollToFeatures = () => {
    const element = document.getElementById("features");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Hero Content */}
        <div className="text-center lg:text-left animate-fade-in">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            AI <span className="gradient-text">Trading</span>
            <br />Assistant
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Get expert trading insights powered by advanced AI. Specialized in Indian Stock Market analysis and profitable trading strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              className="glow-button px-8 py-4 rounded-xl font-semibold text-white"
              data-testid="start-trading-button"
            >
              Start Trading Chat
            </Button>
            <Button
              variant="outline"
              onClick={scrollToFeatures}
              className="glass-effect border-2 border-electric px-8 py-4 rounded-xl font-semibold text-white hover:bg-electric hover:bg-opacity-20 transition-all backdrop-blur-sm"
              data-testid="learn-more-button"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="animate-fade-in animation-delay-300">
          <ChatInterface />
        </div>
      </div>
    </section>
  );
}