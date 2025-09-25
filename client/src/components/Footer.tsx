import React from "react";
import { Link } from "wouter";
import { Mail, Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { MobileAdSlot } from "./AdSlot";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Mail, href: "mailto:contact@toolcloud.in", label: "Email", color: "hover:text-cyan-400" },
    { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-400" },
    { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-400" },
    { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-blue-300" },
    { icon: Youtube, href: "#", label: "YouTube", color: "hover:text-red-400" },
  ];

  return (
    <footer className="bg-muted/10 border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left - Logo & Tagline */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold animate-glow-pulse">
                TC
              </div>
              <span className="text-xl font-bold hero-gradient">ToolCloud.in</span>
            </Link>
            <p className="text-muted-foreground">
              Your complete digital toolkit with 384+ free online tools for every need.
            </p>
          </div>

          {/* Center - Social Icons */}
          <div className="flex justify-center items-start">
            <div className="flex space-x-6">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  className={`text-muted-foreground transition-colors ${color}`}
                  aria-label={label}
                  data-testid={`social-link-${label.toLowerCase()}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right - Copyright & Links */}
          <div className="text-right">
            <p className="text-muted-foreground mb-2">
              © <span data-testid="current-year">{currentYear}</span> ToolCloud.in
            </p>
            <div className="space-x-4">
              <a
                href="#privacy"
                className="text-muted-foreground hover:text-cyan-400 transition-colors text-sm"
                data-testid="privacy-link"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-muted-foreground hover:text-cyan-400 transition-colors text-sm"
                data-testid="terms-link"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile AdMob Banner */}
      <MobileAdSlot />
    </footer>
  );
}
