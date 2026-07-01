import React, { useState, useEffect } from 'react';
import { X, Gift, Sparkles, Star, ShoppingBag } from 'lucide-react';

const ChristmasModalSouthIndian = ({ onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  const handleClose = () => {
    setShow(false);
    localStorage.setItem('homemart_christmas_modal_shown', 'true');
    setTimeout(onClose, 300);
  };

  return (
    <div 
      className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-opacity duration-500 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Elegant Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md" 
        onClick={handleClose}
      >
        {/* Subtle Snow */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute text-white text-sm opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            ❄
          </div>
        ))}
      </div>

      {/* Compact Modal - 50% Width */}
      <div 
        className={`relative w-full max-w-md transform transition-all duration-500 ${
          show ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <style>{`
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes sparkle {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.2); }
          }
          
          @keyframes shine {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          
          .shine-effect {
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
            background-size: 200% 100%;
            animation: shine 3s infinite;
          }
        `}</style>

        {/* Main Card - Classy & Compact */}
        <div className="relative bg-gradient-to-br from-white via-red-50 to-green-50 rounded-3xl shadow-2xl overflow-hidden border-4 border-white/50"
             style={{ backdropFilter: 'blur(20px)' }}>
          
          {/* Top Decorative Strip */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-green-500 to-red-500"></div>

          {/* Close Button - Elegant */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg 
                     transition transform hover:scale-110 hover:rotate-90 duration-300"
          >
            <X className="w-4 h-4 text-gray-700" />
          </button>

          <div className="p-8">
            {/* Icon Header - Cute & Minimal */}
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-green-600 rounded-2xl 
                              flex items-center justify-center shadow-xl transform rotate-12 
                              hover:rotate-0 transition duration-500">
                  <Gift className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 text-2xl" style={{ animation: 'float 2s ease-in-out infinite' }}>
                  🎄
                </div>
                <div className="absolute -bottom-2 -left-2 text-2xl" style={{ animation: 'float 2s ease-in-out infinite', animationDelay: '1s' }}>
                  ⭐
                </div>
              </div>
            </div>

            {/* Title - Elegant Typography */}
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold mb-2"
                  style={{ 
                    fontFamily: "'Playfair Display', serif",
                    background: 'linear-gradient(135deg, #dc2626 0%, #16a34a 50%, #dc2626 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                Christmas Sale
              </h2>
              <p className="text-sm text-gray-600 font-medium">
                🎁 Exclusive Offers Just for You
              </p>
            </div>

            {/* Offers - Compact Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { label: 'Electronics', discount: '50%', icon: '📱', color: 'from-blue-500 to-cyan-500' },
                { label: 'Appliances', discount: '40%', icon: '🏠', color: 'from-purple-500 to-pink-500' },
                { label: 'Watches', discount: '60%', icon: '⌚', color: 'from-orange-500 to-red-500' },
                { label: 'Audio', discount: '55%', icon: '🎧', color: 'from-green-500 to-emerald-500' }
              ].map((item, i) => (
                <div key={i} 
                     className={`bg-gradient-to-br ${item.color} p-4 rounded-xl text-white text-center 
                               shadow-lg transform hover:scale-105 transition duration-300`}>
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-2xl font-black mb-1">{item.discount}</p>
                  <p className="text-xs font-semibold opacity-90">OFF</p>
                  <p className="text-xs mt-1 opacity-80">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Benefits - Minimal Icons */}
            <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-2xl p-4 mb-6">
              <div className="grid grid-cols-2 gap-3 text-center text-sm">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl">🚚</span>
                  <span className="font-semibold text-gray-700">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl">💝</span>
                  <span className="font-semibold text-gray-700">Gift Wrap</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl">💰</span>
                  <span className="font-semibold text-gray-700">Cashback</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl">⚡</span>
                  <span className="font-semibold text-gray-700">0% EMI</span>
                </div>
              </div>
            </div>

            {/* Urgency - Compact */}
            <div className="bg-gradient-to-r from-red-600 to-green-600 text-white rounded-2xl p-4 mb-6 text-center">
              <p className="text-lg font-bold mb-1">⏰ Hurry! Sale Ends Soon</p>
              <p className="text-sm opacity-90">Limited time offer - Don't miss out!</p>
            </div>

            {/* CTA Button - Elegant */}
            <button
              onClick={handleClose}
              className="w-full relative overflow-hidden bg-gradient-to-r from-red-600 via-green-600 to-red-600 
                       hover:from-red-700 hover:to-green-700 text-white py-4 rounded-2xl 
                       font-bold text-lg shadow-xl transform hover:scale-105 transition duration-300
                       flex items-center justify-center gap-3 group"
            >
              <div className="absolute inset-0 shine-effect"></div>
              <ShoppingBag className="w-5 h-5 relative z-10 group-hover:rotate-12 transition duration-300" />
              <span className="relative z-10">Shop Now</span>
              <Sparkles className="w-5 h-5 relative z-10 group-hover:rotate-12 transition duration-300" />
            </button>

            {/* Footer - Minimal */}
            <p className="text-center text-xs text-gray-500 mt-4">
              🎄 Merry Christmas & Happy New Year 🎊
            </p>
          </div>

          {/* Bottom Decorative Strip */}
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-green-500 via-red-500 to-green-500"></div>
        </div>

        {/* Decorative Corner Elements */}
        <div className="absolute -top-3 -left-3 text-3xl" style={{ animation: 'sparkle 2s ease-in-out infinite' }}>
          ✨
        </div>
        <div className="absolute -top-3 -right-3 text-3xl" style={{ animation: 'sparkle 2s ease-in-out infinite', animationDelay: '0.5s' }}>
          ⭐
        </div>
        <div className="absolute -bottom-3 -left-3 text-3xl" style={{ animation: 'sparkle 2s ease-in-out infinite', animationDelay: '1s' }}>
          🎁
        </div>
        <div className="absolute -bottom-3 -right-3 text-3xl" style={{ animation: 'sparkle 2s ease-in-out infinite', animationDelay: '1.5s' }}>
          🎄
        </div>
      </div>
    </div>
  );
};

export default ChristmasModalSouthIndian;