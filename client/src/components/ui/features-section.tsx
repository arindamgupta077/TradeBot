import { TrendingUp, Brain, Shield, Clock, Flag, Filter } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Real-time Analysis",
    description: "Get instant market analysis and trading insights based on current market conditions and technical indicators.",
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Leveraging Google Gemini AI for sophisticated market analysis and profitable trading strategies.",
  },
  {
    icon: Shield,
    title: "Risk Management",
    description: "Built-in risk assessment and management strategies to protect your investments and maximize returns.",
  },
  {
    icon: Clock,
    title: "24/7 Available",
    description: "Your AI trading assistant is always ready to help, providing insights whenever you need them.",
  },
  {
    icon: Flag,
    title: "Indian Market Expert",
    description: "Specialized knowledge of Indian Stock Market, NSE, BSE, and local trading regulations.",
  },
  {
    icon: Filter,
    title: "Focused Responses",
    description: "Strictly focused on trading and finance topics, ensuring you get relevant and valuable insights only.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Why Choose Our <span className="gradient-text">AI Assistant</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Powered by advanced AI technology and specialized for Indian Stock Market trading
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-effect rounded-2xl p-8 hover:bg-opacity-20 transition-all group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`feature-${index}`}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-electric to-neon-teal rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="text-white text-2xl w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}