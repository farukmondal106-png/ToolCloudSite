import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Tool } from "@shared/schema";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { HeroSection } from "@/components/HeroSection";
import { SearchFilters } from "@/components/SearchFilters";
import { StatsSection } from "@/components/StatsSection";
import { ToolsGrid } from "@/components/ToolsGrid";
import { Footer } from "@/components/Footer";
import { AuthModals } from "@/components/AuthModals";
import { GDPRBanner } from "@/components/GDPRBanner";
import { HeaderAdSlot, SidebarAdSlot, ContentAdSlot, FooterAdSlot } from "@/components/AdSlot";
import { useToolSearch } from "@/hooks/useTools";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const [, setLocation] = useLocation();
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const { isLoggedIn } = useAuth();

  const {
    tools,
    isLoading,
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
  } = useToolSearch();

  // Copy protection
  useEffect(() => {
    const handleContextMenu = (e: Event) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && (e.key === 'c' || e.key === 'a' || e.key === 'v' || e.key === 's' || e.key === 'u')) {
        e.preventDefault();
      }
      if (e.key === 'F12') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    // Console warning
    console.warn('🚨 This website is protected by ToolCloud security systems. Unauthorized access is prohibited.');

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToolClick = (tool: Tool) => {
    setLocation(`/tool/${tool.id}`);
  };

  const handleGetStarted = () => {
    if (!isLoggedIn) {
      setShowLogin(true);
    } else {
      // Scroll to tools section
      document.getElementById('tools-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoginPromptClick = () => {
    setShowLogin(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* GDPR Banner */}
      <GDPRBanner />

      {/* Header Ad Slot */}
      <div className="w-full bg-muted/20 p-2 text-center text-xs text-muted-foreground">
        <HeaderAdSlot />
      </div>

      {/* Header & Navigation */}
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLoginClick={() => setShowLogin(true)}
        onSignupClick={() => setShowSignup(true)}
      />

      <MobileNav
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLoginClick={() => setShowLogin(true)}
        onSignupClick={() => setShowSignup(true)}
      />

      {/* Sidebar Ads */}
      <SidebarAdSlot position="left" />
      <SidebarAdSlot position="right" />

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          <HeroSection onGetStarted={handleGetStarted} />

          {/* Search & Filter Section */}
          <SearchFilters
            searchTerm={searchTerm}
            category={category}
            onSearchChange={setSearchTerm}
            onCategoryChange={setCategory}
          />

          {/* Content Ad Slot 1 */}
          <ContentAdSlot slotNumber={1} />

          {/* Stats Section */}
          <StatsSection />

          {/* Tools Grid */}
          <div id="tools-section">
            <ToolsGrid
              tools={tools}
              isLoading={isLoading}
              onToolClick={handleToolClick}
            />
          </div>

          {/* Content Ad Slot 2 */}
          <ContentAdSlot slotNumber={2} />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Footer Ad Slot */}
      <div className="w-full bg-muted/20 p-2 text-center text-xs text-muted-foreground">
        <FooterAdSlot />
      </div>

      {/* Auth Modals */}
      <AuthModals
        showLogin={showLogin}
        showSignup={showSignup}
        onCloseLogin={() => setShowLogin(false)}
        onCloseSignup={() => setShowSignup(false)}
        onSwitchToSignup={() => {
          setShowLogin(false);
          setShowSignup(true);
        }}
        onSwitchToLogin={() => {
          setShowSignup(false);
          setShowLogin(true);
        }}
      />
    </div>
  );
}
