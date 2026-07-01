import React from 'react';
import { Zap } from 'lucide-react';

const Logo = ({ size = 'default', showText = true, className = '', theme = 'light' }) => {
  const sizes = {
    small: { 
      container: 'w-8 h-8', 
      icon: 'w-4 h-4', 
      text: 'text-lg',
      rounded: 'rounded-lg' 
    },
    default: { 
      container: 'w-12 h-12', 
      icon: 'w-6 h-6', 
      text: 'text-2xl',
      rounded: 'rounded-xl' 
    },
    large: { 
      container: 'w-16 h-16', 
      icon: 'w-8 h-8', 
      text: 'text-3xl',
      rounded: 'rounded-2xl' 
    }
  };

  const currentSize = sizes[size] || sizes.default;

  // Theme-specific styles
  const themeStyles = {
    light: {
      text1: 'text-primary',
      text2: 'text-secondary'
    },
    dark: {
      text1: 'bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent',
      text2: 'text-cyan-100'
    }
  };

  const currentTheme = themeStyles[theme] || themeStyles.light;

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      {/* Add custom font for dark theme */}
      {theme === 'dark' && (
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&display=swap');
        `}</style>
      )}
      
      {/* Luxurious Icon Container */}
      <div className={`${currentSize.container} ${currentSize.rounded} 
                      bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-600 
                      flex items-center justify-center 
                      shadow-lg hover:shadow-[0_10px_40px_rgba(34,211,238,0.4)]
                      transition-all duration-300
                      group-hover:scale-105`}>
        <Zap className={`${currentSize.icon} text-white fill-current`} strokeWidth={2.5} />
      </div>
      
      {/* Text */}
        <div className={`flex flex-col ${theme === 'dark' ? 'logo-text-dark' : ''}`}>
          <div className={`font-bold ${currentSize.text} leading-none`}>
            <span className={currentTheme.text1}>TECH</span>
            <span className={currentTheme.text2}> MART</span>
          </div>
          <span className={`text-[10px] font-medium tracking-wider uppercase ${theme === 'dark' ? 'text-cyan-200/60' : 'text-gray-500'}`}>
            Smart Technology. Real Solutions.
          </span>
        </div>
    </div>
  );
};

export default Logo;