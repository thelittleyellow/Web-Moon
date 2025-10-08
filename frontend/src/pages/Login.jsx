import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Facebook } from 'lucide-react';
import { mockLogin, mockGoogleSignUp, mockFacebookSignUp } from '../mock';
import { useToast } from '../hooks/use-toast';
import Navbar from '../components/Navbar';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const result = await mockLogin(email, password);
      if (result.success) {
        toast({
          title: "Success!",
          description: "Logged in successfully. Welcome back!",
        });
        setTimeout(() => {
          navigate('/');
        }, 1000);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error.message || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setLoading(true);
    try {
      const result = provider === 'google' 
        ? await mockGoogleSignUp() 
        : await mockFacebookSignUp();
      
      if (result.success) {
        toast({
          title: "Success!",
          description: `Logged in with ${provider} successfully.`,
        });
        setTimeout(() => {
          navigate('/');
        }, 1000);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Illustration */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 via-purple-900 to-orange-900">
        {/* Stars */}
        <div className="absolute top-10 left-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-40 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-32 left-1/3 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-16 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        
        {/* Mountains - Back Layer */}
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

        {/* Lake Reflection Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-indigo-950/50 to-transparent backdrop-blur-[1px]"></div>
        
        {/* Trees Silhouette */}
        <div className="absolute bottom-20 left-10 w-2 h-32 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
        <div className="absolute bottom-20 left-16 w-2 h-40 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
        <div className="absolute bottom-20 right-32 w-2 h-36 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
        <div className="absolute bottom-20 right-40 w-2 h-44 bg-gradient-to-t from-orange-950/60 to-transparent"></div>
      </div>

      <Navbar />

      {/* Login Form */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
        <div className="glassmorphism-card w-full max-w-md p-8 rounded-3xl">
          <h2 className="text-3xl font-bold text-white text-center mb-2">Log In</h2>
          <p className="text-white/70 text-center mb-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 transition-colors">
              Sign Up
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Mail className="w-5 h-5 text-white/60" />
              </div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/10 border border-white/20 rounded-xl px-12 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Lock className="w-5 h-5 text-white/60" />
              </div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/10 border border-white/20 rounded-xl px-12 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
              />
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button type="button" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging In...' : 'Log In'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="px-4 text-white/50 text-sm">or</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          {/* Social Login */}
          <div className="flex gap-4">
            <button
              onClick={() => handleSocialLogin('facebook')}
              disabled={loading}
              className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Facebook className="w-5 h-5" />
              <span>Facebook</span>
            </button>
            <button
              onClick={() => handleSocialLogin('google')}
              disabled={loading}
              className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Google</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;