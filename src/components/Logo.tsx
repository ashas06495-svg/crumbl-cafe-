import React from 'react';

export default function Logo({ 
  className = "", 
  iconSize = 44 
}: { 
  className?: string, 
  iconSize?: number 
}) {
  return (
    <div className={`flex items-center gap-3 md:gap-4 group cursor-pointer ${className}`}>
      {/* Premium 'C' Monogram */}
      <div className="relative flex items-center justify-center">
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-[#C89B6D] rounded-full blur-md opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
        <svg 
          width={iconSize} 
          height={iconSize} 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#C89B6D] shrink-0 drop-shadow-[0_0_12px_rgba(200,155,109,0.15)] group-hover:drop-shadow-[0_0_20px_rgba(200,155,109,0.35)] transition-all duration-700 relative z-10"
        >
          {/* Outer classic C curve */}
          <path 
            d="M29.5 12.5C27 8.5 22.5 6 17.5 6C9.5 6 3 12.5 3 20.5C3 28.5 9.5 35 17.5 35C24.5 35 30 30 31.5 23.5" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            className="transition-all duration-700 group-hover:stroke-[1.75]"
          />
          {/* Inner layered swirl representing pastry folds / steam */}
          <path 
            d="M23.5 16.5C22 14.5 19.5 13 16.5 13C12.5 13 9.5 16.5 9.5 20.5C9.5 24.5 12.5 28 16.5 28C20 28 23.5 25.5 25 22" 
            stroke="currentColor" 
            strokeWidth="0.75" 
            strokeLinecap="round" 
            className="transition-all duration-700 group-hover:stroke-1 opacity-80"
          />
          {/* Delicate center accent */}
          <circle cx="18" cy="20.5" r="1.5" fill="currentColor" className="transition-all duration-700 group-hover:scale-110 origin-center" />
          <circle cx="22" cy="18.5" r="0.75" fill="currentColor" className="transition-all duration-700 group-hover:scale-125 origin-center opacity-70" />
        </svg>
      </div>
      
      {/* Elegant Wordmark */}
      <div className="flex flex-col justify-center">
        <span className="font-serif text-[1.65rem] lg:text-[1.85rem] font-medium tracking-[0.12em] leading-none text-[#F5E6D3] group-hover:text-white transition-colors duration-700 drop-shadow-sm">
          CRUMBL
        </span>
        <span className="font-sans text-[0.55rem] lg:text-[0.65rem] tracking-[0.38em] uppercase text-[#C89B6D] mt-1.5 opacity-90 font-light transition-opacity duration-700 group-hover:opacity-100">
          Patisserie & Cafe
        </span>
      </div>
    </div>
  );
}
