import React from "react";
import { Tool } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { getCategoryInfo } from "@/lib/toolsDatabase";

interface ToolCardProps {
  tool: Tool;
  onClick: (tool: Tool) => void;
}

export function ToolCard({ tool, onClick }: ToolCardProps) {
  const categoryInfo = getCategoryInfo(tool.category);

  return (
    <div
      className={`tool-card bg-card border-2 border-border rounded-xl p-4 text-center hover:scale-105 transition-all duration-300 cursor-pointer ${categoryInfo.glowClass}`}
      onClick={() => onClick(tool)}
      data-testid={`tool-card-${tool.id}`}
    >
      <div className="text-3xl mb-3">{tool.emoji}</div>
      <h3 className="font-semibold text-sm mb-2 line-clamp-2">{tool.name}</h3>
      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{tool.description}</p>
      {tool.isPremium && (
        <div className="text-xs text-yellow-500 mb-2 font-medium">Premium</div>
      )}
      <Button
        className="w-full px-3 py-2 text-xs hover:bg-primary/90 transition-colors"
        data-testid={`open-tool-${tool.id}`}
      >
        Open Tool
      </Button>
    </div>
  );
}
