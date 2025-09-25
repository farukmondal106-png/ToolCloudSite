import React from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useCategories } from "@/hooks/useTools";
import { formatCategoryName } from "@/lib/toolsDatabase";

interface SearchFiltersProps {
  searchTerm: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export function SearchFilters({ searchTerm, category, onSearchChange, onCategoryChange }: SearchFiltersProps) {
  const { data: categoriesData } = useCategories();
  const categories = categoriesData?.categories || [];

  const quickFilters = [
    { label: "All", value: "", color: "hover:bg-cyan-500" },
    { label: "PDF", value: "pdf", color: "hover:bg-red-500" },
    { label: "Image", value: "image", color: "hover:bg-green-500" },
    { label: "Video", value: "video", color: "hover:bg-blue-500" },
    { label: "Audio", value: "audio", color: "hover:bg-purple-500" },
    { label: "Text", value: "text", color: "hover:bg-yellow-500" },
    { label: "File", value: "file", color: "hover:bg-cyan-500" },
    { label: "Security", value: "security", color: "hover:bg-indigo-500" },
    { label: "Design", value: "design", color: "hover:bg-orange-500" },
  ];

  return (
    <div className="mt-12 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="Search from 384+ tools..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-6 py-4 text-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            data-testid="search-main"
          />
          <Search className="absolute right-6 top-5 h-5 w-5 text-muted-foreground" />
        </div>
        <Select value={category} onValueChange={onCategoryChange}>
          <SelectTrigger className="px-6 py-4 text-lg w-full md:w-64" data-testid="category-filter">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.name} value={cat.name}>
                {formatCategoryName(cat.name)} ({cat.count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Quick Filters */}
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        {quickFilters.map((filter) => (
          <Button
            key={filter.value}
            onClick={() => onCategoryChange(filter.value)}
            variant={category === filter.value ? "default" : "secondary"}
            className={`px-4 py-2 rounded-lg transition-colors ${
              category === filter.value
                ? "bg-cyan-500 text-white"
                : `bg-muted ${filter.color} hover:text-white`
            }`}
            data-testid={`filter-btn-${filter.value || "all"}`}
          >
            {filter.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
