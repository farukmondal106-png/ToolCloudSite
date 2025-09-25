import React, { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useFirebaseAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Search, Info, Mail, Grid3x3, LogIn, UserPlus } from "lucide-react";

interface MobileNavProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onLoginClick: () => void;
  onSignupClick: () => void;
}

export function MobileNav({ searchTerm, onSearchChange, onLoginClick, onSignupClick }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const { user, logout, isLoggedIn } = useAuth();
  const { signInWithGoogle } = useFirebaseAuth();

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      setIsOpen(false);
    } catch (error) {
      console.error("Google login failed:", error);
    }
  };

  const handleLogin = () => {
    onLoginClick();
    setIsOpen(false);
  };

  const handleSignup = () => {
    onSignupClick();
    setIsOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
  };

  return (
    <nav className="lg:hidden bg-background border-b border-border sticky top-0 z-40 backdrop-blur-md">
      <div className="px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold animate-glow-pulse">
              TC
            </div>
            <span className="text-lg font-bold hero-gradient">ToolCloud</span>
          </Link>

          {/* Date/Time Mobile */}
          <div className="text-xs text-muted-foreground">
            <span data-testid="datetime-mobile">{formatDateTime(currentTime)}</span>
          </div>

          {/* Hamburger Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-muted"
                data-testid="mobile-menu-btn"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                      TC
                    </div>
                    <span className="text-lg font-bold hero-gradient">ToolCloud</span>
                  </div>
                </div>

                {/* Search */}
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search tools..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pr-10 focus:ring-2 focus:ring-cyan-500"
                    data-testid="search-mobile"
                  />
                  <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                </div>

                {/* Menu Items */}
                <div className="space-y-4">
                  <a
                    href="#about"
                    className="flex items-center py-2 text-foreground hover:text-cyan-400 transition-colors hover:pl-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Info className="mr-2 h-4 w-4" />
                    About
                  </a>
                  <a
                    href="#contact"
                    className="flex items-center py-2 text-foreground hover:text-cyan-400 transition-colors hover:pl-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Contact
                  </a>
                  <a
                    href="#categories"
                    className="flex items-center py-2 text-foreground hover:text-cyan-400 transition-colors hover:pl-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Grid3x3 className="mr-2 h-4 w-4" />
                    Categories
                  </a>
                </div>

                {/* Auth Section */}
                <div className="border-t border-border pt-4">
                  {isLoggedIn ? (
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">
                        Logged in as: <span className="text-foreground" data-testid="username-mobile">{user?.name}</span>
                      </div>
                      <Button
                        onClick={handleLogout}
                        variant="destructive"
                        className="w-full"
                        data-testid="logout-btn-mobile"
                      >
                        <X className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Button
                        onClick={handleLogin}
                        variant="outline"
                        className="w-full border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white"
                        data-testid="login-btn-mobile"
                      >
                        <LogIn className="mr-2 h-4 w-4" />
                        Login
                      </Button>
                      <Button
                        onClick={handleSignup}
                        className="w-full bg-cyan-500 hover:bg-cyan-600"
                        data-testid="signup-btn-mobile"
                      >
                        <UserPlus className="mr-2 h-4 w-4" />
                        Sign Up
                      </Button>
                      <Button
                        onClick={handleGoogleLogin}
                        variant="destructive"
                        className="w-full bg-red-500 hover:bg-red-600"
                        data-testid="google-login-mobile"
                      >
                        <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Google Login
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
