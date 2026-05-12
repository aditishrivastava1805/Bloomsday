import React from 'react';

// Simple flower icon for various uses
export function SimpleFlowerIcon({ className = "w-6 h-6", color = "var(--accent-rose)" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100">
      <ellipse cx="50" cy="30" rx="15" ry="25" fill={color} transform="rotate(0 50 50)" opacity="0.8" />
      <ellipse cx="50" cy="30" rx="15" ry="25" fill={color} transform="rotate(72 50 50)" opacity="0.8" />
      <ellipse cx="50" cy="30" rx="15" ry="25" fill={color} transform="rotate(144 50 50)" opacity="0.8" />
      <ellipse cx="50" cy="30" rx="15" ry="25" fill={color} transform="rotate(216 50 50)" opacity="0.8" />
      <ellipse cx="50" cy="30" rx="15" ry="25" fill={color} transform="rotate(288 50 50)" opacity="0.8" />
      <circle cx="50" cy="50" r="10" fill="#FDFBF7" />
    </svg>
  );
}

// Leaf accent for decorative purposes
export function LeafAccent({ className = "w-8 h-8", color = "var(--sage)" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100">
      <path 
        d="M20 80 Q20 20 80 20 Q60 40 50 80 Q40 40 20 80 Z" 
        fill={color} 
        opacity="0.3"
      />
      <path 
        d="M50 20 L50 80" 
        stroke={color} 
        strokeWidth="2" 
        opacity="0.4"
      />
    </svg>
  );
}

// Scattered petals decoration
export function ScatteredPetals() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
      <svg className="absolute top-10 left-20 w-6 h-6" viewBox="0 0 20 20">
        <ellipse cx="10" cy="10" rx="6" ry="9" fill="var(--accent-rose)" transform="rotate(45 10 10)" />
      </svg>
      <svg className="absolute top-40 right-16 w-5 h-5" viewBox="0 0 20 20">
        <ellipse cx="10" cy="10" rx="5" ry="8" fill="var(--accent-terracotta)" transform="rotate(-30 10 10)" />
      </svg>
      <svg className="absolute bottom-32 left-10 w-7 h-7" viewBox="0 0 20 20">
        <ellipse cx="10" cy="10" rx="6" ry="9" fill="var(--muted-olive)" transform="rotate(60 10 10)" />
      </svg>
      <svg className="absolute top-60 right-32 w-4 h-4" viewBox="0 0 20 20">
        <ellipse cx="10" cy="10" rx="5" ry="7" fill="var(--accent-rose)" transform="rotate(90 10 10)" />
      </svg>
    </div>
  );
}

// Decorative branch with minimal leaves
export function MinimalBranch({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 100" fill="none">
      {/* Main branch */}
      <path 
        d="M10 50 Q60 45 100 50 Q140 55 190 50" 
        stroke="var(--soft-taupe)" 
        strokeWidth="2" 
        opacity="0.3"
      />
      
      {/* Small leaves */}
      <ellipse cx="40" cy="40" rx="8" ry="12" fill="var(--sage)" opacity="0.2" transform="rotate(-30 40 40)" />
      <ellipse cx="80" cy="45" rx="8" ry="12" fill="var(--muted-olive)" opacity="0.2" transform="rotate(20 80 45)" />
      <ellipse cx="120" cy="42" rx="8" ry="12" fill="var(--sage)" opacity="0.2" transform="rotate(-40 120 42)" />
      <ellipse cx="160" cy="48" rx="8" ry="12" fill="var(--muted-olive)" opacity="0.2" transform="rotate(15 160 48)" />
    </svg>
  );
}

// Circular floral wreath accent
export function FloralWreath({ className = "w-32 h-32" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100">
      {/* Circle base */}
      <circle cx="50" cy="50" r="35" fill="none" stroke="var(--soft-taupe)" strokeWidth="0.5" opacity="0.3" />
      
      {/* Small flowers around the circle */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 50 + 35 * Math.cos(rad);
        const y = 50 + 35 * Math.sin(rad);
        return (
          <g key={i} transform={`translate(${x}, ${y})`}>
            <circle r="3" fill="var(--accent-rose)" opacity="0.3" />
            <circle r="1.5" fill="var(--accent-terracotta)" opacity="0.4" />
          </g>
        );
      })}
    </svg>
  );
}

// Elegant flourish divider
export function ElegantFlourish({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 40" fill="none">
      {/* Center ornament */}
      <circle cx="100" cy="20" r="4" fill="var(--accent-rose)" opacity="0.3" />
      
      {/* Curved lines */}
      <path 
        d="M40 20 Q70 15 100 20" 
        stroke="var(--accent-rose)" 
        strokeWidth="1" 
        opacity="0.2"
      />
      <path 
        d="M100 20 Q130 15 160 20" 
        stroke="var(--accent-rose)" 
        strokeWidth="1" 
        opacity="0.2"
      />
      
      {/* Small accent dots */}
      <circle cx="50" cy="20" r="2" fill="var(--accent-rose)" opacity="0.2" />
      <circle cx="150" cy="20" r="2" fill="var(--accent-rose)" opacity="0.2" />
      <circle cx="70" cy="18" r="1.5" fill="var(--accent-terracotta)" opacity="0.2" />
      <circle cx="130" cy="18" r="1.5" fill="var(--accent-terracotta)" opacity="0.2" />
    </svg>
  );
}

// Soft bokeh circles for backgrounds
export function SoftBokeh() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div 
        className="absolute top-20 right-16 w-40 h-40 rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(201, 166, 154, 0.08) 0%, transparent 70%)',
          filter: 'blur(30px)'
        }} 
      />
      <div 
        className="absolute bottom-40 left-20 w-60 h-60 rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(212, 216, 212, 0.08) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }} 
      />
      <div 
        className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(212, 165, 154, 0.06) 0%, transparent 70%)',
          filter: 'blur(25px)'
        }} 
      />
    </div>
  );
}
