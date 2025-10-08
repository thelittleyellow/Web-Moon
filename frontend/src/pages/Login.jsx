import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Login = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 via-purple-900 to-orange-900"></div>
      <Navbar />
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="glassmorphism-card w-full max-w-md p-8 rounded-3xl">
          <h2 className="text-3xl font-bold text-white text-center mb-2">Log In</h2>
          <p className="text-white/70 text-center mb-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 transition-colors">
              Sign Up
            </Link>
          </p>
          <p className="text-white/60 text-center">Login page coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default Login;