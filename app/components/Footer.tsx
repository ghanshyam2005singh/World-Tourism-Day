"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import OathModal from "./OathModal";

const Footer = () => {
  const [isOathModalOpen, setIsOathModalOpen] = useState(false);
  const router = useRouter();

  const handleOathAccept = () => {
    setIsOathModalOpen(false);
    // Navigate to certificate page after accepting oath
    router.push('/certificate');
  };

  return (
    <>
      <footer className="bg-gradient-to-r from-[#002147] to-[#0057b7] text-white py-8 mt-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-6">
            {/* Event Information */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold mb-4 text-yellow-300">Event Information</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                International World Tourism Day Celebration organized by Lucknow University
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4 text-yellow-300">Quick Links</h3>
              <div className="flex flex-col gap-3">
                <Link 
                  href="/" 
                  className="bg-white/10 text-white border border-white/30 hover:bg-white hover:text-[#002147] transition-all duration-200 px-4 py-2 rounded-lg backdrop-blur-sm text-sm font-medium"
                >
                  Home
                </Link>
                <button 
                  onClick={() => setIsOathModalOpen(true)}
                  className="bg-yellow-400 text-[#002147] hover:bg-yellow-300 hover:text-[#003366] transition-all duration-200 px-4 py-2 rounded-lg shadow-md text-sm font-semibold"
                >
                  Generate Certificate
                </button>
                <a
                  href="https://www.lkouniv.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 text-white border border-white/30 hover:bg-white hover:text-[#002147] transition-all duration-200 px-4 py-2 rounded-lg backdrop-blur-sm text-sm font-medium"
                >
                  University Website
                </a>
              </div>
            </div>

            {/* Contact Information */}
            <div className="text-center md:text-right">
              <h3 className="text-xl font-bold mb-4 text-yellow-300">Contact</h3>
              <div className="text-white/90 text-sm space-y-3">
                <div>
                  <a 
                    href="mailto:srivastava_anupama@lkouniv.ac.in" 
                    className="bg-white/10 text-white border border-white/30 hover:bg-white hover:text-[#002147] transition-all duration-200 px-3 py-2 rounded-lg backdrop-blur-sm inline-block font-medium"
                  >
                    📧 Event Coordinator
                  </a>
                </div>
                <div>
                  <a
                    href="https://www.lkouniv.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 text-white border border-white/30 hover:bg-white hover:text-[#002147] transition-all duration-200 px-3 py-2 rounded-lg backdrop-blur-sm inline-block font-medium"
                  >
                    🏛️ Lucknow University
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-white/20 pt-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
              {/* Copyright */}
              <div className="text-white/90 text-center sm:text-left">
                © {new Date().getFullYear()}{" "}
                <Link
                  href="https://www.lkouniv.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-300 hover:text-yellow-200 transition-colors duration-200 font-semibold underline decoration-yellow-300/50 hover:decoration-yellow-200"
                >
                  Lucknow University
                </Link>
                . All rights reserved.
              </div>

              {/* Developer Credit */}
              <div className="text-white/90 text-center sm:text-right">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-1 sm:gap-2">
    <span>
      Developed by{" "}
      <span className="font-semibold text-yellow-300">Ghanshyam Singh</span>
    </span>
    <span className="hidden sm:inline text-yellow-300 text-xs">|</span>
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
      <a 
        href="mailto:ghanshyam2005singh@gmail.com" 
        className="text-yellow-300 hover:text-yellow-200 transition-colors duration-200 font-medium underline decoration-yellow-300/50 hover:decoration-yellow-200 text-xs"
      >
        📧 Email Developer
      </a>
      <span className="hidden sm:inline text-yellow-300 text-xs">•</span>
      <a 
        href="tel:9616903212" 
        className="text-yellow-300 hover:text-yellow-200 transition-colors duration-200 font-medium underline decoration-yellow-300/50 hover:decoration-yellow-200 text-xs"
      >
        📱 Call Developer
      </a>
    </div>
    </div>
              </div>
            </div>
          </div>

          {/* University Badge */}
          <div className="text-center mt-6 pt-4 border-t border-white/10">
            <div className="bg-white/5 border border-white/20 rounded-lg px-4 py-2 inline-block backdrop-blur-sm">
              <p className="text-sm text-white/90 font-medium">
                🏆 Established 1867 | One of India's Premier Universities
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Oath Modal */}
      <OathModal
        open={isOathModalOpen}
        onAccept={handleOathAccept}
        onClose={() => setIsOathModalOpen(false)}
      />
    </>
  );
};

export default Footer;