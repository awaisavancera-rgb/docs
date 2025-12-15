'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <nav className="container mx-auto px-4 py-4" aria-label="header menu">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0" aria-label="company logo that leads to home page">
            <div className="text-2xl font-bold text-[#002856]">AUBG</div>
          </Link>

          {/* Right Side Navigation */}
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#005092]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 17 16" xmlns="http://www.w3.org/2000/svg">
                  <path opacity=".5" d="M14.03 2.343A7.947 7.947 0 008.373 0a7.947 7.947 0 00-5.657 2.343c-3.119 3.12-3.119 8.195 0 11.314A7.947 7.947 0 008.373 16a7.948 7.948 0 005.657-2.343c3.12-3.12 3.12-8.195 0-11.314z" fill="currentColor"/>
                </svg>
                <span>{currentLang}</span>
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <button onClick={() => setCurrentLang('EN')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">EN</button>
                <button onClick={() => setCurrentLang('BG')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">BG</button>
                <button onClick={() => setCurrentLang('Albanian')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Albanian</button>
                <button onClick={() => setCurrentLang('Russian')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Russian</button>
              </div>
            </div>

            {/* Search Button */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-gray-100 rounded-full"
              aria-label="Open Search"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.443 17.973l-4.409-4.409A8.26 8.26 0 008.507.25a8.257 8.257 0 100 16.514 8.214 8.214 0 005.053-1.726l4.41 4.406a1.041 1.041 0 101.474-1.47zM8.507 14.67A6.172 6.172 0 012.34 8.507 6.175 6.175 0 018.507 2.34a6.177 6.177 0 016.168 6.167c0 3.398-2.77 6.164-6.168 6.164z" fill="currentColor" stroke="currentColor" strokeWidth=".5"/>
              </svg>
            </button>

            {/* Donate Button - Hidden on mobile */}
            <Link 
              href="/donate" 
              className="hidden md:block px-4 py-2 text-sm font-medium text-[#005092] border border-[#005092] rounded hover:bg-[#005092] hover:text-white transition-colors"
            >
              Donate
            </Link>

            {/* Apply Now Button */}
            <Link 
              href="/admissions" 
              className="px-4 py-2 text-sm font-medium text-white bg-[#E55B2B] rounded hover:bg-[#CA2A02] transition-colors"
            >
              Apply Now
            </Link>

            {/* Explore/Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-[#005092]"
              aria-label="Open extended menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 19 16" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="M0 .125h18.25v2H0zM0 7h14.11v2H0zM0 13.875h18.25v2H0z"/>
              </svg>
              <span className="hidden md:inline">EXPLORE</span>
            </button>
          </div>
        </div>

        {/* Search Bar (when open) */}
        {isSearchOpen && (
          <div className="mt-4 pt-4 border-t">
            <form className="flex gap-2">
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#005092]"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-[#005092] text-white rounded hover:bg-[#002856] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsMenuOpen(false)}>
          <div 
            className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-[#002856]">Menu</h2>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
                aria-label="Close extended menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 15 16" xmlns="http://www.w3.org/2000/svg">
                  <path fill="currentColor" d="M1.414.87L14.32 13.775l-1.414 1.414L0 2.284z"/>
                  <path fill="currentColor" d="M12.904.87L0 13.775l1.414 1.414L14.319 2.284z"/>
                </svg>
              </button>
            </div>
            
            <nav className="space-y-4">
              <Link href="/academics" className="block text-lg font-medium text-gray-800 hover:text-[#005092]">Academics</Link>
              <Link href="/admissions" className="block text-lg font-medium text-gray-800 hover:text-[#005092]">Admissions</Link>
              <Link href="/student-life" className="block text-lg font-medium text-gray-800 hover:text-[#005092]">Student Life</Link>
              <Link href="/about" className="block text-lg font-medium text-gray-800 hover:text-[#005092]">About AUBG</Link>
              <Link href="/alumni" className="block text-lg font-medium text-gray-800 hover:text-[#005092]">Alumni</Link>
              <Link href="/contact" className="block text-lg font-medium text-gray-800 hover:text-[#005092]">Contact</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
