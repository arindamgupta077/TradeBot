import { Twitter, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const quickLinks = ["Home", "Features", "About", "Contact"];
const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
];

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="glass-effect py-12 px-4 mt-20" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-electric to-neon-teal rounded-xl flex items-center justify-center">
                <i className="fas fa-robot text-white text-lg"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold gradient-text">NEXTGENAI</h3>
                <p className="text-sm text-gray-300">Trading Assistant</p>
              </div>
            </div>
            <p className="text-gray-300">
              Advanced AI-powered trading assistant specialized in Indian Stock Market analysis and profitable strategies.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollToSection(link)}
                  className="block text-gray-300 hover:text-white transition-colors text-left"
                  data-testid={`footer-link-${link.toLowerCase()}`}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Button
                  key={label}
                  variant="ghost"
                  size="sm"
                  asChild
                  className="w-10 h-10 glass-effect rounded-lg hover:bg-opacity-30 transition-all"
                  data-testid={`social-link-${label.toLowerCase()}`}
                >
                  <a href={href} aria-label={label}>
                    <Icon className="text-white w-5 h-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-glass-border mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 NEXTGENAI. All rights reserved. Powered by Google Gemini AI.
          </p>
        </div>
      </div>
    </footer>
  );
}