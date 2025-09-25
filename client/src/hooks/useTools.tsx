import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tool } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface UseToolsOptions {
  category?: string;
  search?: string;
  limit?: number;
}

export function useTools(options: UseToolsOptions = {}) {
  const { category, search, limit = 100 } = options;
  
  const queryKey = ["/api/tools", category, search, limit.toString()].filter(Boolean);
  
  return useQuery<{ tools: Tool[] }>({
    queryKey,
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category) params.append("category", category);
      if (search) params.append("search", search);
      params.append("limit", limit.toString());
      
      const response = await fetch(`/api/tools?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch tools");
      }
      return response.json();
    },
  });
}

export function useTool(id: string) {
  return useQuery<{ tool: Tool }>({
    queryKey: ["/api/tools", id],
    enabled: !!id,
  });
}

export function useCategories() {
  return useQuery<{ categories: Array<{ name: string; count: number; displayName: string }> }>({
    queryKey: ["/api/categories"],
  });
}

export function useStats() {
  return useQuery<{ stats: { totalTools: number; totalCategories: number; freeAccess: string; availability: string } }>({
    queryKey: ["/api/stats"],
  });
}

export function useToolSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading, error } = useTools({
    search: debouncedSearch,
    category: category || undefined,
  });

  return {
    tools: data?.tools || [],
    isLoading,
    error,
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
  };
}
