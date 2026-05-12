import React from 'react';

export function BackgroundFloralDecoration() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Soft organic blobs */}
      <div 
        className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-[0.03]"
        style={{ 
          background: 'radial-gradient(circle, var(--accent-rose) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }} 
      />
      <div 
        className="absolute bottom-40 left-10 w-96 h-96 rounded-full opacity-[0.03]"
        style={{ 
          background: 'radial-gradient(circle, var(--sage) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }} 
      />
      <div 
        className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full opacity-[0.02]"
        style={{ 
          background: 'radial-gradient(circle, var(--soft-taupe) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }} 
      />
      
      {/* Subtle floral illustrations - minimalist petal shapes */}
      <svg className="absolute top-10 left-5 w-16 h-16 opacity-5" viewBox="0 0 100 100">
        <path 
          d="M50 20 Q60 30 50 40 Q40 30 50 20" 
          fill="var(--accent-rose)" 
        />
        <path 
          d="M50 60 Q60 70 50 80 Q40 70 50 60" 
          fill="var(--accent-rose)" 
        />
        <path 
          d="M30 40 Q40 50 30 60 Q20 50 30 40" 
          fill="var(--accent-rose)" 
        />
        <path 
          d="M70 40 Q80 50 70 60 Q60 50 70 40" 
          fill="var(--accent-rose)" 
        />
      </svg>

      <svg className="absolute bottom-20 right-8 w-20 h-20 opacity-5" viewBox="0 0 100 100">
        <ellipse cx="50" cy="30" rx="15" ry="25" fill="var(--muted-olive)" transform="rotate(45 50 50)" />
        <ellipse cx="50" cy="30" rx="15" ry="25" fill="var(--muted-olive)" transform="rotate(-45 50 50)" />
        <ellipse cx="50" cy="30" rx="15" ry="25" fill="var(--muted-olive)" transform="rotate(90 50 50)" />
        <circle cx="50" cy="50" r="8" fill="var(--accent-terracotta)" />
      </svg>
    </div>
  );
}

export function FloralDivider() {
  return (
    <div className="flex items-center justify-center py-6">
      <svg width="60" height="8" viewBox="0 0 60 8" className="opacity-20">
        <circle cx="30" cy="4" r="3" fill="var(--accent-rose)" />
        <circle cx="10" cy="4" r="2" fill="var(--accent-rose)" />
        <circle cx="50" cy="4" r="2" fill="var(--accent-rose)" />
        <line x1="12" y1="4" x2="28" y2="4" stroke="var(--accent-rose)" strokeWidth="0.5" />
        <line x1="32" y1="4" x2="48" y2="4" stroke="var(--accent-rose)" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

export function FloralCornerDecoration({ position = 'top-left' }: { position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  const positionClasses = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 rotate-90',
    'bottom-left': 'bottom-0 left-0 -rotate-90',
    'bottom-right': 'bottom-0 right-0 rotate-180',
  };

  return (
    <div className={`absolute ${positionClasses[position]} w-20 h-20 opacity-5 pointer-events-none`}>
      <svg viewBox="0 0 100 100">
        <path 
          d="M0 0 Q20 10 40 0 M0 20 Q20 30 40 20 M0 40 Q15 45 30 40" 
          stroke="var(--accent-rose)" 
          strokeWidth="2" 
          fill="none"
        />
      </svg>
    </div>
  );
}

export function PastelGradientCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div 
      className={`bg-gradient-to-br from-white to-[#F5F1EB] ${className}`}
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F1EB 100%)',
      }}
    >
      {children}
    </div>
  );
}

export function FloralTexture() {
  return (
    <div className="absolute inset-0 opacity-[0.015] pointer-events-none">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="floral-texture" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="2" fill="var(--accent-rose)" />
            <circle cx="80" cy="50" r="1.5" fill="var(--muted-olive)" />
            <circle cx="50" cy="80" r="1" fill="var(--accent-terracotta)" />
            <path d="M10 10 Q15 12 20 10" stroke="var(--accent-rose)" strokeWidth="0.5" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#floral-texture)" />
      </svg>
    </div>
  );
}
