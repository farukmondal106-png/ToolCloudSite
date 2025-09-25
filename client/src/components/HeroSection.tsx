import React from "react";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="text-center py-16">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 hero-gradient animate-glow-pulse">
        ToolCloud.in — Your Complete Digital Toolkit
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
        Access 384+ free tools: PDF, Image, Video, Audio, AI, and more.
      </p>
      <Button
        onClick={onGetStarted}
        className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-semibold text-lg hover:scale-105 transition-transform neon-glow"
        data-testid="get-started-btn"
      >
        <Rocket className="mr-2 h-5 w-5" />
        Get Started Free All Tools
      </Button>
    </section>
  );
}
