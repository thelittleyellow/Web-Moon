import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Zap, Star } from 'lucide-react';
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
      icon: Sparkles,
      title: "Beautiful Design",
      description: "Modern glassmorphism UI with stunning visual effects"
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "Your data is protected with enterprise-grade security"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance for the best user experience"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 via-purple-900 to-orange-900">
        {/* Stars */}
        <div className="absolute top-10 left-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-40 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-32 left-1/3 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-16 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-40 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Mountains */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-auto" viewBox="0 0 1440 600" preserveAspectRatio="none">
            <path d="M0,400 L360,200 L720,300 L1080,150 L1440,350 L1440,600 L0,600 Z" 
              fill="url(#mountain-gradient-1)" opacity="0.3" />
            <path d="M0,450 L240,250 L480,350 L720,200 L960,320 L1200,250 L1440,400 L1440,600 L0,600 Z" 
              fill="url(#mountain-gradient-2)" opacity="0.5" />
            <path d="M0,500 L360,350 L720,450 L1080,380 L1440,480 L1440,600 L0,600 Z" 
              fill="url(#mountain-gradient-3)" opacity="0.7" />
            
            <defs>
              <linearGradient id="mountain-gradient-1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4c1d95" />
                <stop offset="100%" stopColor="#581c87" />
              </linearGradient>
              <linearGradient id="mountain-gradient-2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="mountain-gradient-3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#c026d3" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Lake Reflection */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-indigo-950/50 to-transparent backdrop-blur-[1px]"></div>
        
        {/* Trees */}
        <div className="absolute bottom-20 left-10 w-2 h-32 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
        <div className="absolute bottom-20 left-16 w-2 h-40 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
        <div className="absolute bottom-20 right-32 w-2 h-36 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
        <div className="absolute bottom-20 right-40 w-2 h-44 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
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
                  className="ml-4 text-sm text-blue-400 hover:text-blue-300 underline"
                >
                  Logout
                </button>
              </p>
            </div>
          )}

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Glassmorphism
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience the beauty of modern design with stunning glassmorphism effects and nature-inspired aesthetics
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            {!currentUser ? (
              <>
                <Link
                  to="/signup"
                  className="glassmorphism-card px-8 py-4 rounded-xl text-white font-semibold hover:bg-white/15 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/login"
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <Link
                to="/about"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 inline-flex items-center gap-2"
              >
                Explore More
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="glassmorphism-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;