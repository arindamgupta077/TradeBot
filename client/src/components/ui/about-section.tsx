import { Button } from "@/components/ui/button";
import { Check, Rocket } from "lucide-react";

const benefits = [
  "Advanced Google Gemini AI Integration",
  "Specialized Indian Stock Market Knowledge",
  "Real-time Market Analysis & Insights",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">
              Powered by <span className="gradient-text">NEXTGENAI</span>
            </h2>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              We're revolutionizing how traders interact with AI technology. Our specialized trading assistant combines cutting-edge artificial intelligence with deep market expertise.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={benefit} className="flex items-center space-x-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-electric to-neon-teal rounded-full flex items-center justify-center">
                    <Check className="text-white w-4 h-4" />
                  </div>
                  <span className="text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-effect rounded-2xl p-8 animate-fade-in animation-delay-300">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-electric to-neon-teal rounded-full flex items-center justify-center mx-auto mb-6">
                <Rocket className="text-white w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Ready to Start Trading?</h3>
              <p className="text-gray-300 mb-6">
                Join thousands of traders who trust our AI assistant for market insights and profitable strategies.
              </p>
              <Button
                className="glow-button w-full py-4 rounded-xl font-semibold text-white"
                data-testid="get-started-button"
              >
                Get Started Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}