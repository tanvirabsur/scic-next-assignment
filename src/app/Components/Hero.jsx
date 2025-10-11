'use client'
import { ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';


export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 w-fit hover:bg-white/20 transition-all">
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200">
                New Collection 2025
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Elevate Your
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 block">
                  Style
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 max-w-md leading-relaxed">
                Discover our curated collection of premium products designed for the modern lifestyle. Shop now and transform your world.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Shop Now
                  <ArrowRight
                    size={20}
                    className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
                  />
                </span>
              </button>

              <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm">
                Explore More
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-white/10">
              <div>
                <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  10K+
                </p>
                <p className="text-sm text-gray-400 mt-1">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  50K+
                </p>
                <p className="text-sm text-gray-400 mt-1">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  24/7
                </p>
                <p className="text-sm text-gray-400 mt-1">Support</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 lg:h-full flex items-center justify-center">
            <div className="relative w-64 h-96 sm:w-80 sm:h-full">
              {/* Floating cards */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl backdrop-blur-xl border border-white/20 transform rotate-6 hover:rotate-12 transition-transform duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-3xl backdrop-blur-xl border border-white/20 transform -rotate-6 hover:-rotate-12 transition-transform duration-500"></div>

              {/* Center card with icon */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl backdrop-blur-2xl border border-white/30 flex items-center justify-center shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                <div className="text-center space-y-4">
                  <div className="inline-flex p-4 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl">
                    <ShoppingBag size={48} className="text-white" />
                  </div>
                  <p className="text-white font-semibold text-lg">Premium Shopping</p>
                  <p className="text-gray-300 text-sm">Experience luxury at its finest</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400 text-sm">Scroll to explore</p>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-2 animate-bounce">
            <div className="w-1 h-2 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}