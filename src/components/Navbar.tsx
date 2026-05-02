"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className={`sticky top-[1.875rem] z-50 max-w-7xl mx-auto w-[95%] mt-[1.875rem] bg-white shadow-sm border border-gray-100 transition-all duration-300 ${isMobileMenuOpen ? "rounded-3xl" : "rounded-[62.4375rem]"}`}>
      <div className="px-8 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-bold text-2xl tracking-tighter text-black flex items-baseline">
              <img src="/images/Logo.svg" alt="Tovirex Logo" className="h-6 md:h-8 w-auto" />
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-10">
            <Link href="/services" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Our Services
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              About Us
            </Link>
            <Link href="/portfolio" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Portfolio
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Button and Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex bg-tovirex-cyan hover:bg-tovirex-cyan-dark text-black font-semibold text-sm px-6 py-2.5 rounded-full transition-colors"
            >
              Get In Touch
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-black focus:outline-none flex items-center justify-center"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={4} />
              ) : (
                <img src="/hamburger_menu.svg" alt="Menu" className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Expanded Area */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0 pb-0"}`}>
          <div className="flex flex-col space-y-4 pt-4 border-t border-gray-100">
            <Link 
              href="/services" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-800 hover:text-black px-2 py-1 transition-colors"
            >
              Our Services
            </Link>
            <Link 
              href="/about" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-800 hover:text-black px-2 py-1 transition-colors"
            >
              About Us
            </Link>
            <Link 
              href="/portfolio" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-800 hover:text-black px-2 py-1 transition-colors"
            >
              Portfolio
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-800 hover:text-black px-2 py-1 transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="sm:hidden text-center bg-tovirex-cyan hover:bg-tovirex-cyan-dark text-black font-semibold text-base px-6 py-3 rounded-full transition-colors mt-2"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
