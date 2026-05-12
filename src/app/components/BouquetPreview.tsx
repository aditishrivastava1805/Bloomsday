import React from 'react';
import { flowers } from '../data/flowers';
import { BouquetItem } from '../context/AppContext';

interface BouquetPreviewProps {
  items: BouquetItem[];
  size?: 'small' | 'medium' | 'large';
}

export function BouquetPreview({ items, size = 'medium' }: BouquetPreviewProps) {
  const sizeClasses = {
    small: 'w-16 h-20',
    medium: 'w-24 h-28',
    large: 'w-32 h-36',
  };

  const containerSize = sizeClasses[size];

  // Get flower data for each item
  const flowerData = items.map(item => {
    const flower = flowers.find(f => f.id === item.flowerId);
    return { ...item, flower };
  }).filter(item => item.flower);

  // Create a visual arrangement
  return (
    <div className={`${containerSize} relative`}>
      {/* Vase/Base */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-8 rounded-b-lg"
        style={{ 
          background: 'linear-gradient(to bottom, #E8E3DB 0%, #D4D8D4 100%)',
          clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
        }}
      />

      {/* Flowers arranged in a bouquet */}
      <div className="absolute inset-0 flex items-end justify-center">
        <div className="relative w-full h-full flex items-end justify-center pb-6">
          {flowerData.slice(0, 5).map((item, index) => {
            if (!item.flower) return null;
            
            // Calculate positions for a natural bouquet look
            const positions = [
              { x: '50%', rotate: 0, scale: 1.1, zIndex: 5 }, // Center
              { x: '30%', rotate: -15, scale: 0.9, zIndex: 3 }, // Left
              { x: '70%', rotate: 15, scale: 0.9, zIndex: 3 }, // Right
              { x: '20%', rotate: -25, scale: 0.8, zIndex: 2 }, // Far left
              { x: '80%', rotate: 25, scale: 0.8, zIndex: 2 }, // Far right
            ];

            const pos = positions[index] || positions[0];

            return (
              <div
                key={`${item.flowerId}-${index}`}
                className="absolute bottom-0"
                style={{
                  left: pos.x,
                  transform: `translateX(-50%) rotate(${pos.rotate}deg) scale(${pos.scale})`,
                  zIndex: pos.zIndex,
                }}
              >
                {/* Stem */}
                <div 
                  className="w-0.5 h-8 mx-auto"
                  style={{ background: 'linear-gradient(to bottom, #9CA89C 0%, #7A8A7A 100%)' }}
                />
                {/* Flower head */}
                <div 
                  className="w-6 h-6 rounded-full -mt-3 mx-auto border-2 border-white/50"
                  style={{ 
                    backgroundImage: `url(${item.flower.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(1.1)',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Quantity indicator */}
      {items.reduce((sum, item) => sum + item.quantity, 0) > 5 && (
        <div 
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C9A69A] text-white text-xs flex items-center justify-center"
          style={{ fontSize: '0.625rem' }}
        >
          {items.reduce((sum, item) => sum + item.quantity, 0)}
        </div>
      )}
    </div>
  );
}

// Simpler icon version for navigation or small spaces
export function BouquetIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none">
      {/* Vase */}
      <path 
        d="M35 70 L40 90 Q50 95 60 90 L65 70 Z" 
        fill="var(--soft-taupe)" 
        opacity="0.6"
      />
      
      {/* Flowers */}
      <circle cx="40" cy="40" r="8" fill="var(--accent-rose)" opacity="0.7" />
      <circle cx="50" cy="35" r="9" fill="var(--accent-terracotta)" opacity="0.8" />
      <circle cx="60" cy="40" r="8" fill="var(--accent-rose)" opacity="0.7" />
      <circle cx="55" cy="50" r="7" fill="var(--muted-olive)" opacity="0.6" />
      
      {/* Stems */}
      <line x1="40" y1="48" x2="45" y2="70" stroke="var(--sage)" strokeWidth="2" opacity="0.5" />
      <line x1="50" y1="44" x2="50" y2="70" stroke="var(--sage)" strokeWidth="2" opacity="0.5" />
      <line x1="60" y1="48" x2="55" y2="70" stroke="var(--sage)" strokeWidth="2" opacity="0.5" />
      
      {/* Center details */}
      <circle cx="40" cy="40" r="3" fill="white" opacity="0.5" />
      <circle cx="50" cy="35" r="3" fill="white" opacity="0.5" />
      <circle cx="60" cy="40" r="3" fill="white" opacity="0.5" />
    </svg>
  );
}
