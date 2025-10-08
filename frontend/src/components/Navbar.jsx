import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Settings } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400/30 to-purple-500/30 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-purple-500"></div>
          </div>
          
          {/* Menu Items */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white/90 hover:text-white transition-all duration-300 font-medium">
              Home
            </Link>
            <Link to="/service" className="text-white/90 hover:text-white transition-all duration-300 font-medium">
              Service
            </Link>
            <Link to="/contact" className="text-white/90 hover:text-white transition-all duration-300 font-medium">
              Contact
            </Link>
            <Link to="/about" className="text-white/90 hover:text-white transition-all duration-300 font-medium">
              About
            </Link>
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-4">
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300">
            <Search className="w-5 h-5 text-white" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300">
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;