export interface Tool {
  id: string;
  name: string;
  category: string;
  emoji: string;
  description: string;
  isPremium?: boolean;
  createdAt?: Date;
}

export interface Category {
  name: string;
  displayName: string;
  count: number;
  color: string;
  glowClass: string;
}

export const categoryColors: Record<string, { color: string; glowClass: string }> = {
  pdf: { color: "#ff4444", glowClass: "category-glow-red" },
  image: { color: "#44ff44", glowClass: "category-glow-green" },
  video: { color: "#4444ff", glowClass: "category-glow-blue" },
  audio: { color: "#ff44ff", glowClass: "category-glow-purple" },
  youtube: { color: "#ff8844", glowClass: "category-glow-orange" },
  document: { color: "#44ffff", glowClass: "category-glow-cyan" },
  web: { color: "#ffff44", glowClass: "category-glow-yellow" },
  text: { color: "#ff8888", glowClass: "category-glow-light-red" },
  data: { color: "#88ff88", glowClass: "category-glow-light-green" },
  security: { color: "#8888ff", glowClass: "category-glow-indigo" },
  ai: { color: "#ff88ff", glowClass: "category-glow-magenta" },
  design: { color: "#ffaa44", glowClass: "category-glow-amber" },
  file: { color: "#44aaff", glowClass: "category-glow-sky" },
  utilities: { color: "#aaff44", glowClass: "category-glow-lime" },
  datetime: { color: "#ff44aa", glowClass: "category-glow-pink" },
  mobile: { color: "#44ffaa", glowClass: "category-glow-teal" },
  cloud: { color: "#aa44ff", glowClass: "category-glow-violet" },
  developer: { color: "#ffaa88", glowClass: "category-glow-peach" },
  social: { color: "#88aaff", glowClass: "category-glow-light-blue" },
  education: { color: "#aaffaa", glowClass: "category-glow-mint" },
  marketing: { color: "#ffccaa", glowClass: "category-glow-light-orange" },
  math: { color: "#aaccff", glowClass: "category-glow-light-sky" },
};

export const getCategoryInfo = (categoryName: string) => {
  return categoryColors[categoryName] || { color: "#888888", glowClass: "category-glow-gray" };
};

export const formatCategoryName = (category: string): string => {
  const displayNames: Record<string, string> = {
    pdf: "PDF Tools",
    image: "Image Tools",
    video: "Video Tools",
    audio: "Audio Tools",
    youtube: "YouTube Tools",
    document: "Document Tools",
    web: "Web Tools",
    text: "Text Tools",
    data: "Data Tools",
    security: "Security Tools",
    ai: "AI/Writing Tools",
    design: "Design Tools",
    file: "File Tools",
    utilities: "Utilities",
    datetime: "Date/Time Tools",
    mobile: "Mobile Tools",
    cloud: "Cloud Tools",
    developer: "Developer Tools",
    social: "Social Media Tools",
    education: "Education Tools",
    marketing: "Marketing Tools",
    math: "Math Tools",
  };
  
  return displayNames[category] || category.charAt(0).toUpperCase() + category.slice(1);
};
