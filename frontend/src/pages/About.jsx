import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Users, Gamepad2, Music, Palette, Heart, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';

const About = () => {
  const sections = [
    {
      icon: Book,
      title: "The Story",
      content: "Touhou Project is a legendary bullet hell game series that takes place in Gensokyo, a mystical realm sealed away from the outside world. Created by ZUN, it has captivated fans worldwide with its rich mythology and intricate storylines."
    },
    {
      icon: Users,
      title: "The Characters",
      content: "Meet a diverse cast of youkai, gods, magicians, and humans. Each character brings unique abilities and personalities, from the diligent shrine maiden Reimu Hakurei to the powerful vampire Remilia Scarlet."
    },
    {
      icon: Gamepad2,
      title: "The Gameplay",
      content: "Experience the thrill of dodging thousands of bullets in mesmerizing patterns. The Spell Card system transforms combat into an elegant dance of light and beauty, inspired by Japanese mythology and folklore."
    },
    {
      icon: Music,
      title: "The Music",
      content: "Immerse yourself in ZUN's iconic soundtrack. Each character and stage features memorable themes that have inspired countless remixes and arrangements by the passionate fanbase."
    },
    {
      icon: Palette,
      title: "The Art",
      content: "Appreciate the unique art style that blends traditional Japanese aesthetics with modern fantasy. The distinctive character designs and beautiful spell card patterns create an unforgettable visual experience."
    },
    {
      icon: Heart,
      title: "The Community",
      content: "Join a vibrant global community of fans who create art, music, games, and more. Touhou's creative freedom has spawned one of gaming's most prolific fan creation ecosystems."
    }
  ];

  const principles = [
    { title: "和 (Wa)", subtitle: "Harmony", description: "Balance between humans and youkai" },
    { title: "寂 (Jaku)", subtitle: "Tranquility", description: "Peace within the sealed realm" },
    { title: "美 (Bi)", subtitle: "Beauty", description: "Elegance in every spell card" },
    { title: "幻 (Gen)", subtitle: "Fantasy", description: "Where dreams become reality" }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-purple-950 to-pink-950">
        {/* Cherry Blossoms */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-pink-300 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-pink-200 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-60 left-1/4 w-3 h-3 bg-pink-400 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Stars */}
        <div className="absolute top-10 left-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-40 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-32 left-1/3 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Mountains */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-auto" viewBox="0 0 1440 600" preserveAspectRatio="none">
            <path d="M0,400 L360,200 L720,300 L1080,150 L1440,350 L1440,600 L0,600 Z" 
              fill="url(#about-mountain-1)" opacity="0.3" />
            <path d="M0,450 L240,250 L480,350 L720,200 L960,320 L1200,250 L1440,400 L1440,600 L0,600 Z" 
              fill="url(#about-mountain-2)" opacity="0.5" />
            <path d="M0,500 L360,350 L720,450 L1080,380 L1440,480 L1440,600 L0,600 Z" 
              fill="url(#about-mountain-3)" opacity="0.7" />
            
            <defs>
              <linearGradient id="about-mountain-1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4c1d95" />
                <stop offset="100%" stopColor="#581c87" />
              </linearGradient>
              <linearGradient id="about-mountain-2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="about-mountain-3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#c026d3" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-pink-950/50 to-transparent backdrop-blur-[1px]"></div>
      </div>

      <Navbar />

      {/* Content */}
      <div className="relative z-10 min-h-screen px-4 py-24">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-wide">
              About Gensokyo
            </h1>
            <p className="text-xl text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text font-light">
              Discover the Fantasy Paradise of the East
            </p>
          </div>

          {/* Zen Principles */}
          <div className="glassmorphism-card p-8 rounded-3xl mb-12">
            <h2 className="text-3xl font-bold text-white text-center mb-8">The Four Principles of Zen</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {principles.map((principle, index) => (
                <div 
                  key={index}
                  className="text-center group"
                >
                  <div className="glassmorphism-card p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                    <h3 className="text-4xl font-bold text-transparent bg-gradient-to-br from-pink-300 to-purple-300 bg-clip-text mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-white font-semibold mb-2 text-sm">{principle.subtitle}</p>
                    <p className="text-white/70 text-xs leading-relaxed">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Sections */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {sections.map((section, index) => (
              <div 
                key={index}
                className="glassmorphism-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400/20 to-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{section.title}</h3>
                    <p className="text-white/70 leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quote Section */}
          <div className="glassmorphism-card p-12 rounded-3xl text-center mb-12">
            <blockquote className="text-2xl md:text-3xl text-white font-light italic mb-6 leading-relaxed">
              "In Gensokyo, the boundary between reality and fantasy blurs.
              <br />Here, forgotten legends find new life."
            </blockquote>
            <p className="text-white/60">— Team Shanghai Alice (ZUN)</p>
          </div>

          {/* CTA Section */}
          <div className="glassmorphism-card p-12 rounded-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Begin Your Journey?</h2>
            <p className="text-white/80 mb-8 text-lg">
              Step through the Hakurei Barrier and experience the magic of Touhou Project
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 inline-flex items-center justify-center gap-2"
              >
                Join Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/"
                className="glassmorphism-card px-8 py-4 rounded-xl text-white font-semibold hover:bg-white/15 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;