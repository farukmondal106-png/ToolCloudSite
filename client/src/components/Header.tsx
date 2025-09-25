import React from "react";
import { Link } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Moon, Sun, Search } from "lucide-react";

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onLoginClick: () => void;
  onSignupClick: () => void;
}

export function Header({ searchTerm, onSearchChange, onLoginClick, onSignupClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isLoggedIn } = useAuth();
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <header className="hidden lg:block sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold animate-glow-pulse">
              TC
            </div>
            <span className="text-xl font-bold hero-gradient">ToolCloud.in</span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-foreground hover:text-cyan-400 transition-colors">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-cyan-400 transition-colors">
              Contact
            </a>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search 384+ tools..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pr-10 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                data-testid="search-desktop"
              />
              <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Date/Time */}
          <div className="text-sm text-muted-foreground">
            <span data-testid="datetime-desktop">{formatDateTime(currentTime)}</span>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm" data-testid="username-desktop">
                  {user?.name}
                </span>
                <Button
                  variant="ghost"
                  onClick={logout}
                  className="text-red-400 hover:text-red-300"
                  data-testid="logout-btn-desktop"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={onLoginClick}
                  className="text-cyan-400 hover:text-cyan-300"
                  data-testid="login-btn-desktop"
                >
                  Login
                </Button>
                <Button
                  onClick={onSignupClick}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white"
                  data-testid="signup-btn-desktop"
                >
                  Sign Up
                </Button>
              </>
            )}

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hover:bg-muted"
              data-testid="theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-cyan-400" />
              ) : (
                <Moon className="h-4 w-4 text-cyan-400" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
