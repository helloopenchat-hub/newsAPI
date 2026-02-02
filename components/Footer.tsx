import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-news-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="font-serif text-3xl font-bold mb-6">newsAI</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Independent, global, uncompromising journalism. Speaking truth to power since 2025.
            </p>
            <div className="flex gap-4">
              <Twitter size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <Facebook size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <Instagram size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <Linkedin size={20} className="text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-200">Sections</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">World</li>
              <li className="hover:text-white cursor-pointer">Politics</li>
              <li className="hover:text-white cursor-pointer">Technology</li>
              <li className="hover:text-white cursor-pointer">Science</li>
              <li className="hover:text-white cursor-pointer">Health</li>
            </ul>
          </div>

           <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-200">Support</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">Contact Us</li>
              <li className="hover:text-white cursor-pointer">Subscriptions</li>
              <li className="hover:text-white cursor-pointer">FAQ</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms of Use</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-200">Daily Newsletter</h3>
            <p className="text-gray-400 text-xs mb-4">
              The most important news directly to your inbox every morning.
            </p>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-gray-800 border-none text-white text-sm px-4 py-3 focus:ring-1 focus:ring-gray-500 w-full"
              />
              <button className="bg-white text-news-black font-bold text-sm px-4 py-3 hover:bg-gray-200 transition-colors flex justify-center items-center gap-2">
                <Mail size={16} /> Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2026 newsAI Media Group. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
            <span className="hover:text-white cursor-pointer">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;