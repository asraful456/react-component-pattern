import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-black tracking-wider">
              <span className="text-[#8CC63F]">FARM</span>
              <span className="text-gray-800">IE</span>
            </Link>
          </div>

          {/* Desktop Menu Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-[#8CC63F] font-semibold text-sm uppercase tracking-wider transition-colors">Home</Link>
            <a href="#" className="text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider transition-colors">About</a>
            <a href="#" className="text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider transition-colors">Pages</a>
            <a href="#" className="text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider transition-colors">Our Product</a>
            <a href="#" className="text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider transition-colors">Farming Practice</a>
            <a href="#" className="text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider transition-colors">News</a>
            <a href="#" className="text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider transition-colors">Contact</a>
          </div>

          {/* Right Buttons (Sign In & Register) */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Sign In Link Update */}
            <Link 
              to="/login" 
              className="text-gray-700 hover:text-[#8CC63F] font-semibold text-sm tracking-wider transition-colors px-3 py-2"
            >
              Sign In
            </Link>
            <Link 
              to="/register" 
              className="bg-[#8CC63F] hover:bg-[#7ab235] text-white font-semibold text-sm tracking-wider px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden space-x-3">
            {/* Sign In Link Update (Mobile Top Bar) */}
            <Link 
              to="/login" 
              className="text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-md transition"
            >
              Sign In
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-[#8CC63F] focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-3">
          <Link to="/" className="block text-[#8CC63F] font-semibold text-sm uppercase tracking-wider py-1" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <a href="#" className="block text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider py-1">About</a>
          <a href="#" className="block text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider py-1">Pages</a>
          <a href="#" className="block text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider py-1">Our Product</a>
          <a href="#" className="block text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider py-1">Farming Practice</a>
          <a href="#" className="block text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider py-1">News</a>
          <a href="#" className="block text-gray-700 hover:text-[#8CC63F] font-medium text-sm uppercase tracking-wider py-1">Contact</a>
          
          <div className="pt-2 flex items-center space-x-3 border-t border-gray-100">
            {/* Sign In Link Update (Mobile Dropdown) */}
            <Link 
              to="/login" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center text-gray-700 border border-gray-300 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition"
            >
              Sign In
            </Link>
            <Link 
              to="/register" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center bg-[#8CC63F] text-white py-2 rounded-lg text-sm font-semibold hover:bg-[#7ab235] transition"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}