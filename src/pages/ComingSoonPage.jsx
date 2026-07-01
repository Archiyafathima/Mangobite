import React from 'react';
import { Link } from 'react-router-dom';
import { Construction, Home, Sparkles, ArrowRight } from 'lucide-react';

const ComingSoonPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-700 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Custom Fonts */}
      <style>{`
      
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      <div className="relative z-10 text-center text-white max-w-3xl">
        {/* Icon */}
        <div className="inline-block mb-8 animate-float">
          <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/50 shadow-2xl">
            <Construction className="w-16 h-16" />
          </div>
        </div>

        {/* Heading */}
        <h1 className=" text-6xl md:text-7xl font-bold mb-6 drop-shadow-2xl">
          Coming Soon!
        </h1>
        
        <p className="text-2xl md:text-3xl mb-12 opacity-95 font-light">
          We're working hard to bring you this category. Stay tuned for amazing products!
        </p>

        {/* Card with Available Categories */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-10 border-2 border-white/30 shadow-2xl">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-amber-200" />
            <p className="text-xl font-bold">Meanwhile, check out our available categories</p>
            <Sparkles className="w-6 h-6 text-amber-200" />
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/products?category=Mobile" 
              className="px-8 py-4 bg-white text-amber-600 rounded-2xl font-bold text-lg 
                       hover:bg-amber-50 transition-all shadow-lg transform hover:scale-105 
                       hover:shadow-xl inline-flex items-center gap-2"
            >
              Mobiles
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/products?category=Laptops" 
              className="px-8 py-4 bg-white text-amber-600 rounded-2xl font-bold text-lg 
                       hover:bg-amber-50 transition-all shadow-lg transform hover:scale-105 
                       hover:shadow-xl inline-flex items-center gap-2"
            >
              Laptops
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/products?category=Electronics" 
              className="px-8 py-4 bg-white text-amber-600 rounded-2xl font-bold text-lg 
                       hover:bg-amber-50 transition-all shadow-lg transform hover:scale-105 
                       hover:shadow-xl inline-flex items-center gap-2"
            >
              Electronics
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/products?category=Watches" 
              className="px-8 py-4 bg-white text-amber-600 rounded-2xl font-bold text-lg 
                       hover:bg-amber-50 transition-all shadow-lg transform hover:scale-105 
                       hover:shadow-xl inline-flex items-center gap-2"
            >
              Watches
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-white text-amber-600 px-10 py-5 
                   rounded-2xl font-bold text-xl hover:bg-amber-50 transition-all shadow-2xl
                   transform hover:scale-105 hover:shadow-3xl"
        >
          <Home className="w-6 h-6" />
          Back to Home
        </Link>

        {/* Newsletter Signup */}
        <div className="mt-12 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/30">
          <p className="text-lg font-semibold mb-4">Get notified when we launch!</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-xl text-gray-900 font-medium 
                       focus:outline-none focus:ring-4 focus:ring-white/50"
            />
            <button className="px-8 py-3 bg-white text-amber-600 rounded-xl font-bold 
                             hover:bg-amber-50 transition-all shadow-lg transform hover:scale-105">
              Notify Me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPage;