import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Moon, Cherry, Flower2, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import { getCurrentUser, mockLogout } from '../mock';
import { useToast } from '../hooks/use-toast';

const Home = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const { toast } = useToast();

  const handleLogout = () => {
    mockLogout();
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
    navigate('/signup');
  };

  const features = [
    {
      icon: Moon,
      title: "Gensokyo Realm",
      description: "Enter the mystical land where humans and youkai coexist in harmony"
    },
    {
      icon: Cherry,
      title: "Spell Card System",
      description: "Experience the elegant danmaku patterns inspired by Japanese mythology"
    },
    {
      icon: Flower2,
      title: "Hakurei Shrine",
      description: "Discover the peaceful sanctuary that maintains the balance of Gensokyo"
    }
  ];

  const characters = [
    { name: "Reimu Hakurei", role: "Shrine Maiden", color: "from-red-400 to-pink-400", slug: "reimu" },
    { name: "Marisa Kirisame", role: "Ordinary Magician", color: "from-yellow-400 to-orange-400", slug: "marisa" },
    { name: "Sanae Kochiya", role: "Living Goddess", color: "from-green-400 to-teal-400", slug: "sanae" },
    { name: "Sakuya Izayoi", role: "Maid of Time", color: "from-blue-400 to-indigo-400", slug: "sakuya" }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Zen Background with Cherry Blossoms */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-purple-950 to-pink-950">
        {/* Floating Cherry Blossoms */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-pink-300 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-pink-200 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-60 left-1/4 w-3 h-3 bg-pink-400 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-32 right-1/3 w-2 h-2 bg-pink-300 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        
        {/* Stars */}
        <div className="absolute top-10 left-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-40 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-32 left-1/3 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Mountains with Zen aesthetic */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-auto" viewBox="0 0 1440 600" preserveAspectRatio="none">
            <path d="M0,400 L360,200 L720,300 L1080,150 L1440,350 L1440,600 L0,600 Z" 
              fill="url(#zen-mountain-1)" opacity="0.3" />
            <path d="M0,450 L240,250 L480,350 L720,200 L960,320 L1200,250 L1440,400 L1440,600 L0,600 Z" 
              fill="url(#zen-mountain-2)" opacity="0.5" />
            <path d="M0,500 L360,350 L720,450 L1080,380 L1440,480 L1440,600 L0,600 Z" 
              fill="url(#zen-mountain-3)" opacity="0.7" />
            
            <defs>
              <linearGradient id="zen-mountain-1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4c1d95" />
                <stop offset="100%" stopColor="#581c87" />
              </linearGradient>
              <linearGradient id="zen-mountain-2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="zen-mountain-3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#c026d3" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Mist Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-pink-950/50 to-transparent backdrop-blur-[2px]"></div>
        
        {/* Torii Gate Silhouette */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 opacity-20">
          <div className="relative">
            {/* Top horizontal bar */}
            <div className="w-48 h-3 bg-red-600/60 rounded-sm mb-1"></div>
            {/* Second bar */}
            <div className="w-44 h-2 bg-red-600/60 rounded-sm mx-auto mb-6"></div>
            {/* Left pillar */}
            <div className="absolute left-8 top-12 w-4 h-32 bg-red-600/60"></div>
            {/* Right pillar */}
            <div className="absolute right-8 top-12 w-4 h-32 bg-red-600/60"></div>
          </div>
        </div>
      </div>

      <Navbar />

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto text-center">
          {/* User Greeting */}
          {currentUser && (
            <div className="glassmorphism-card inline-block px-6 py-3 rounded-full mb-8">
              <p className="text-white/90 flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                Welcome back, <span className="font-semibold">{currentUser.email}</span>
                <button 
                  onClick={handleLogout}
                  className="ml-4 text-sm text-pink-400 hover:text-pink-300 underline"
                >
                  Logout
                </button>
              </p>
            </div>
          )}

          {/* Main Heading with Zen Typography */}
          <div className="mb-6">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Cherry className="w-8 h-8 text-pink-400 animate-pulse" />
              <h1 className="text-7xl md:text-8xl font-bold text-white tracking-wider">
                東方Project
              </h1>
              <Cherry className="w-8 h-8 text-pink-400 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text">
              Touhou Project Zen
            </h2>
          </div>
          
          <p className="text-xl md:text-2xl text-white/80 mb-4 max-w-3xl mx-auto leading-relaxed font-light">
            Journey through the mystical realm of Gensokyo
          </p>
          <p className="text-lg text-white/60 mb-12 max-w-2xl mx-auto italic">
            "Where fantasy and reality intertwine in perfect harmony"
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            {!currentUser ? (
              <>
                <Link
                  to="/signup"
                  className="glassmorphism-card px-8 py-4 rounded-xl text-white font-semibold hover:bg-white/15 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Enter Gensokyo
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50"
                >
                  Learn More
                </Link>
              </>
            ) : (
              <Link
                to="/about"
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 inline-flex items-center gap-2"
              >
                Explore Gensokyo
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="glassmorphism-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Character Cards */}
          <div className="glassmorphism-card p-8 rounded-3xl max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-8 flex items-center justify-center gap-3">
              <Sparkles className="w-6 h-6 text-yellow-400" />
              Legendary Residents
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {characters.map((character, index) => (
                <Link
                  key={index}
                  to={`/character/${character.slug}`}
                  className="glassmorphism-card p-6 rounded-xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${character.color} mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}></div>
                  <h4 className="text-white font-semibold mb-1 text-sm">{character.name}</h4>
                  <p className="text-white/60 text-xs">{character.role}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;