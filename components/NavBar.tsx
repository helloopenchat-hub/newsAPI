import React, { useState } from 'react';
import { Menu, Search, User, X } from 'lucide-react';
import { CURRENT_DATE } from '../constants';

const NavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
      {/* Top Utility Bar - Hidden on mobile */}
      <div className="hidden md:flex justify-between items-center px-6 py-1 bg-news-black text-white text-xs uppercase tracking-widest">
        <div className="flex gap-4">
          <span>Global Edition</span>
          <span>USD/EUR +0.12%</span>
          <span>Tokyo +1.4%</span>
        </div>
        <div className="flex gap-4">
          <span className="hover:text-gray-300 cursor-pointer">Subscribe Now</span>
          <span className="hover:text-gray-300 cursor-pointer">Login</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex justify-between items-center relative">
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Date - Desktop */}
          <div className="hidden md:block text-xs font-sans text-gray-500 w-1/3">
            {CURRENT_DATE}
            <div className="mt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="uppercase tracking-wider font-semibold">Updated Now</span>
            </div>
          </div>

          {/* Logo */}
          <div className="text-center w-full md:w-1/3">
            <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-news-black">
              newsAI
            </h1>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex justify-end w-1/3 gap-4 items-center">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User size={20} className="text-gray-600" />
            </button>
            <button className="bg-news-black text-white px-4 py-2 text-sm font-semibold hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </div>

          {/* Mobile Search Icon */}
          <div className="md:hidden">
             <Search size={24} className="text-gray-600" />
          </div>
        </div>

        {/* Categories Divider */}
        <nav className={`md:block border-t border-gray-100 mt-4 pt-2 ${isMenuOpen ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col md:flex-row justify-center gap-4 md:gap-8 text-sm font-semibold uppercase tracking-wider text-gray-600 py-2">
            {['World', 'Politics', 'Business', 'Technology', 'Science', 'Health', 'Sports', 'Culture'].map((cat) => (
              <li key={cat} className="hover:text-news-black hover:underline cursor-pointer transition-all">
                {cat}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;