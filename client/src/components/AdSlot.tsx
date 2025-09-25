import React from "react";
import { cn } from "@/lib/utils";

interface AdSlotProps {
  className?: string;
  slotId: string;
  format?: "auto" | "vertical" | "banner";
  responsive?: boolean;
  children?: React.ReactNode;
}

export function AdSlot({ 
  className, 
  slotId, 
  format = "auto", 
  responsive = true,
  children 
}: AdSlotProps) {
  // In a real implementation, this would render actual AdSense ads
  // For now, we'll create the structure without mock content
  
  return (
    <div 
      className={cn(
        "w-full bg-muted/20 p-2 rounded-lg text-center text-xs text-muted-foreground",
        className
      )}
      data-testid={`ad-slot-${slotId}`}
    >
      {children || (
        <div className="min-h-[90px] flex items-center justify-center">
          {/* Ad content will be injected here by AdSense */}
          <ins 
            className="adsbygoogle block" 
            style={{ display: "block" }}
            data-ad-client="ca-pub-1234567890123456"
            data-ad-slot={slotId}
            data-ad-format={format}
            data-full-width-responsive={responsive ? "true" : "false"}
          />
        </div>
      )}
    </div>
  );
}

// Specific ad slot components for different placements
export function HeaderAdSlot() {
  return (
    <AdSlot 
      slotId="1234567890"
      className="max-w-screen-xl mx-auto"
    />
  );
}

export function SidebarAdSlot({ position }: { position: "left" | "right" }) {
  return (
    <div className={`hidden lg:block fixed ${position}-4 top-1/2 transform -translate-y-1/2 w-32 z-30`}>
      <AdSlot 
        slotId={position === "left" ? "1234567891" : "1234567892"}
        format="vertical"
      />
    </div>
  );
}

export function ContentAdSlot({ slotNumber }: { slotNumber: 1 | 2 }) {
  return (
    <div className="w-full my-8">
      <AdSlot 
        slotId={slotNumber === 1 ? "1234567893" : "1234567894"}
        responsive
      />
    </div>
  );
}

export function FooterAdSlot() {
  return (
    <AdSlot 
      slotId="1234567896"
      className="max-w-screen-xl mx-auto"
    />
  );
}

export function MobileAdSlot() {
  return (
    <div className="lg:hidden bg-muted/20 p-2 text-center text-xs text-muted-foreground">
      <AdSlot 
        slotId="1234567895"
        format="banner"
      />
    </div>
  );
}
