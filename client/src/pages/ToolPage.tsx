import React from "react";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useTool, useTools } from "@/hooks/useTools";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { Footer } from "@/components/Footer";
import { ToolCard } from "@/components/ToolCard";
import { AdSlot } from "@/components/AdSlot";
import { getCategoryInfo, formatCategoryName } from "@/lib/toolsDatabase";
import { Skeleton } from "@/components/ui/skeleton";

export default function ToolPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = React.useState("");

  const { data: toolData, isLoading, error } = useTool(id!);
  const { data: relatedToolsData } = useTools({ 
    category: toolData?.tool?.category,
    limit: 6 
  });

  const tool = toolData?.tool;
  const relatedTools = relatedToolsData?.tools?.filter(t => t.id !== id) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onLoginClick={() => {}}
          onSignupClick={() => {}}
        />
        <MobileNav
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onLoginClick={() => {}}
          onSignupClick={() => {}}
        />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !tool) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onLoginClick={() => {}}
          onSignupClick={() => {}}
        />
        <MobileNav
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onLoginClick={() => {}}
          onSignupClick={() => {}}
        />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <div className="text-6xl mb-4">❌</div>
            <h1 className="text-2xl font-bold mb-2">Tool Not Found</h1>
            <p className="text-muted-foreground mb-4">
              The tool you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => setLocation("/")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const categoryInfo = getCategoryInfo(tool.category);

  const handleToolClick = (selectedTool: any) => {
    setLocation(`/tool/${selectedTool.id}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLoginClick={() => {}}
        onSignupClick={() => {}}
      />
      <MobileNav
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLoginClick={() => {}}
        onSignupClick={() => {}}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="mb-6 hover:bg-muted"
          data-testid="back-button"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Tools
        </Button>

        {/* Tool Header */}
        <div className={`rounded-xl p-6 mb-8 border-2 ${categoryInfo.glowClass}`}>
          <div className="flex items-start gap-4">
            <div className="text-4xl">{tool.emoji}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold">{tool.name}</h1>
                {tool.isPremium && (
                  <span className="px-2 py-1 bg-yellow-500 text-black text-xs font-medium rounded">
                    Premium
                  </span>
                )}
              </div>
              <p className="text-muted-foreground mb-4">{tool.description}</p>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">
                  Category: {formatCategoryName(tool.category)}
                </span>
                <Button className="bg-primary hover:bg-primary/90">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Launch Tool
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Top Ad Slot */}
        <div className="mb-8">
          <AdSlot slotId="tool-top-ad" className="min-h-[120px]" />
        </div>

        {/* Tool Content Area */}
        <div className="bg-card border border-border rounded-xl p-6 mb-8 min-h-[400px]">
          <h2 className="text-xl font-semibold mb-4">Tool Interface</h2>
          <div className="flex items-center justify-center h-64 bg-muted/20 rounded-lg border-2 border-dashed border-border">
            <div className="text-center">
              <div className="text-4xl mb-2">{tool.emoji}</div>
              <p className="text-muted-foreground">
                Tool interface would be embedded here
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {tool.name} - {tool.description}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Ad Slot */}
        <div className="mb-8">
          <AdSlot slotId="tool-bottom-ad" className="min-h-[120px]" />
        </div>

        {/* Related Tools Section */}
        {relatedTools.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Related {formatCategoryName(tool.category)}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedTools.slice(0, 4).map((relatedTool) => (
                <ToolCard
                  key={relatedTool.id}
                  tool={relatedTool}
                  onClick={handleToolClick}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
