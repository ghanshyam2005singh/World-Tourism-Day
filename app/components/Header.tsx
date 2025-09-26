'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import OathModal from "./OathModal";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOath, setShowOath] = useState(false);
  const router = useRouter();

  // Handler for Generate Certificate click
  const handleGenerateCertificate = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setShowOath(true);
    setIsMenuOpen(false);
  };

  // Handler for accepting the oath
  const handleAcceptOath = () => {
    setShowOath(false);
    router.push("/certificate");
  };

  return (
    <header className="bg-gradient-to-r from-[#002147] via-[#003366] to-[#0057b7] text-white shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header Content */}
        <div className="flex items-center justify-between py-4 lg:py-6">
          {/* Logo and Title Section */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex-shrink-0">
              <Image
                src="/images/lucknow-university-logo.png"
                alt="Lucknow University Logo"
                width={50}
                height={50}
                className="sm:w-[60px] sm:h-[60px] rounded bg-white p-1 shadow-sm"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                International World Tourism Day
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-white/90 mt-1">
                Organized by{" "}
                <Link
                  href="https://www.lkouniv.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-yellow-300 transition-colors duration-200"
                >
                  Lucknow University
                </Link>
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            <Link 
              href="/" 
              className="bg-white/10 text-white border border-white/30 text-sm lg:text-base font-medium hover:bg-white hover:text-[#002147] transition-all duration-200 px-4 py-2 rounded-lg backdrop-blur-sm"
            >
              Home
            </Link>
            <a
              href="/certificate"
              onClick={handleGenerateCertificate}
              className="bg-yellow-400 text-[#002147] text-sm lg:text-base font-semibold hover:bg-yellow-300 hover:text-[#003366] transition-all duration-200 px-4 py-2 rounded-lg shadow-md"
            >
              Generate Certificate
            </a>
            <a
              href="https://www.lkouniv.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 text-white border border-white/30 text-sm lg:text-base font-medium hover:bg-white hover:text-[#002147] transition-all duration-200 px-4 py-2 rounded-lg backdrop-blur-sm"
            >
              University
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden bg-white/10 border border-white/30 p-2 rounded-lg hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/20 py-4 backdrop-blur-sm">
            <nav className="flex flex-col gap-3">
              <Link 
                href="/" 
                className="bg-white/10 text-white border border-white/30 text-sm font-medium hover:bg-white hover:text-[#002147] transition-all duration-200 px-4 py-3 rounded-lg backdrop-blur-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <a
                href="/certificate"
                onClick={handleGenerateCertificate}
                className="bg-yellow-400 text-[#002147] text-sm font-semibold hover:bg-yellow-300 hover:text-[#003366] transition-all duration-200 px-4 py-3 rounded-lg shadow-md"
              >
                Generate Certificate
              </a>
              <a
                href="https://www.lkouniv.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 text-white border border-white/30 text-sm font-medium hover:bg-white hover:text-[#002147] transition-all duration-200 px-4 py-3 rounded-lg backdrop-blur-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                University Website
              </a>
            </nav>
          </div>
        )}

        {/* Oath Modal */}
        <OathModal
          open={showOath}
          onAccept={handleAcceptOath}
          onClose={() => setShowOath(false)}
        />
      </div>
    </header>
  );
};

export default Header;