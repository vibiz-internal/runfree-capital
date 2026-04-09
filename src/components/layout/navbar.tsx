"use client";
import { config } from "@/lib/config";
import { authEnabled } from "@/lib/auth-client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0052CC, #00A88F)' }}>
            <span className="text-white font-bold text-sm font-heading">R</span>
          </div>
          <span className="font-heading font-bold text-lg text-gray-900 group-hover:text-[#0052CC] transition-colors">
            {config.product.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-600 hover:text-[#0052CC] text-sm font-medium transition-colors">
            How It Works
          </a>
          <a href="#pricing" className="text-gray-600 hover:text-[#0052CC] text-sm font-medium transition-colors">
            Pricing
          </a>
          <a href="#faq" className="text-gray-600 hover:text-[#0052CC] text-sm font-medium transition-colors">
            FAQ
          </a>
          {authEnabled && (
            <a href="/login" className="text-gray-600 hover:text-[#0052CC] text-sm font-medium transition-colors">
              Log in
            </a>
          )}
          <a
            href="/signup"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/25 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #0052CC, #0066ff)' }}
          >
            {config.hero.cta.text}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-4">
          <a href="#features" className="block text-gray-700 font-medium py-2" onClick={() => setMobileOpen(false)}>How It Works</a>
          <a href="#pricing" className="block text-gray-700 font-medium py-2" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#faq" className="block text-gray-700 font-medium py-2" onClick={() => setMobileOpen(false)}>FAQ</a>
          {authEnabled && (
            <a href="/login" className="block text-gray-700 font-medium py-2" onClick={() => setMobileOpen(false)}>Log in</a>
          )}
          <a
            href="/signup"
            className="block w-full text-center px-5 py-3 rounded-lg text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #0052CC, #0066ff)' }}
            onClick={() => setMobileOpen(false)}
          >
            {config.hero.cta.text}
          </a>
        </div>
      )}
    </nav>
  );
}
