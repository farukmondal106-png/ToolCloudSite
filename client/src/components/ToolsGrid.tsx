import React, { useState } from "react";
import { Tool } from "@shared/schema";
import { ToolCard } from "./ToolCard";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";

interface ToolsGridProps {
  tools: Tool[];
  isLoading: boolean;
  onToolClick: (tool: Tool) => void;
}

export function ToolsGrid({ tools, isLoading, onToolClick }: ToolsGridProps) {
  const [displayedCount, setDisplayedCount] = useState(20);
  const { isLoggedIn } = useAuth();

  const maxTools = isLoggedIn ? tools.length : Math.min(100, tools.length);
  const toolsToShow = tools.slice(0, Math.min(displayedCount, maxTools));
  const hasMore = displayedCount < maxTools;

  const loadMore = () => {
    setDisplayedCount(prev => Math.min(prev + 20, maxTools));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
        <span className="ml-2 text-muted-foreground">Loading tools...</span>
      </div>
    );
  }

  if (tools.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold mb-2">No tools found</h3>
        <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">Featured Tools</h2>
        <div className="text-sm text-muted-foreground">
          <span data-testid="tools-count">
            Showing {toolsToShow.length} of {isLoggedIn ? "384+" : "100"} tools
          </span>
          {!isLoggedIn && (
            <span className="ml-2 text-cyan-400 cursor-pointer hover:underline">
              Login to access all tools
            </span>
          )}
        </div>
      </div>

      {/* Tools Grid Container */}
      <div 
        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
        data-testid="tools-grid"
      >
        {toolsToShow.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            onClick={onToolClick}
          />
        ))}
      </div>

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center mt-12">
          <Button
            onClick={loadMore}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-semibold hover:scale-105 transition-transform neon-glow"
            data-testid="load-more"
          >
            Load More Tools
          </Button>
        </div>
      )}
    </section>
  );
}
