import React from "react";
import { useStats } from "@/hooks/useTools";

export function StatsSection() {
  const { data: statsData } = useStats();
  const stats = statsData?.stats;

  const statsDisplay = [
    { value: stats?.totalTools || "384+", label: "Tools", color: "text-cyan-400" },
    { value: stats?.totalCategories || "21", label: "Categories", color: "text-purple-400" },
    { value: stats?.freeAccess || "100%", label: "Free", color: "text-green-400" },
    { value: stats?.availability || "24/7", label: "Access", color: "text-orange-400" },
  ];

  return (
    <section className="py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {statsDisplay.map((stat, index) => (
          <div key={index} className="text-center">
            <div className={`text-4xl md:text-5xl font-bold mb-2 animate-glow-pulse ${stat.color}`}>
              {stat.value}
            </div>
            <div className="text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
